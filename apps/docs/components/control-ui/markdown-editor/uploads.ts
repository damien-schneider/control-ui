import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { defaultMarkdownEditorLabels, type MarkdownEditorLabels } from "./context";
import type { MarkdownEditorEngine } from "./engine";
import { type MarkdownUrlPolicy, persistentUrlPolicy } from "./url-policy";

export type MarkdownImage = { url: string; alt?: string; title?: string };
export type MarkdownImageUploader = (
  file: File,
  options: { signal: AbortSignal; onProgress: (progress: number) => void },
) => Promise<MarkdownImage>;
export type MarkdownImageUpload = {
  id: string;
  file: File;
  status: "uploading" | "error";
  progress?: number;
  error?: string;
};

export const markdownImageTypes = ["image/png", "image/jpeg", "image/gif", "image/webp", "image/avif"];

const megabytes = (bytes: number) => Math.max(0.1, Math.round((bytes / 1024 / 1024) * 10) / 10);

export function useImageUploads(
  engine: MarkdownEditorEngine | null,
  uploader: MarkdownImageUploader | undefined,
  maxImageBytes: number,
  isUrlAllowed: MarkdownUrlPolicy = persistentUrlPolicy,
  labels: Pick<
    MarkdownEditorLabels,
    "uploadFailed" | "uploadRejected" | "uploadUrlRefused" | "pendingUpload"
  > = defaultMarkdownEditorLabels,
) {
  const [uploads, setUploads] = useState<MarkdownImageUpload[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const uploadPrefix = useId();
  const nextId = useRef(0);
  const jobs = useRef(new Map<string, { file: File; controller: AbortController }>());

  function discard(id: string) {
    jobs.current.get(id)?.controller.abort();
    jobs.current.delete(id);
    setUploads((current) => current.filter((item) => item.id !== id));
  }

  function cancelAll() {
    for (const job of jobs.current.values()) job.controller.abort();
    jobs.current.clear();
    setUploads([]);
  }

  useEffect(() => {
    const activeJobs = jobs.current;
    return () => {
      for (const job of activeJobs.values()) job.controller.abort();
      activeJobs.clear();
    };
  }, []);

  const reconcile = useEffectEvent(() => {
    if (!engine || nextId.current === 0) return;
    const placeholders = new Set(engine.uploads.ids());
    for (const id of jobs.current.keys()) if (!placeholders.delete(id)) discard(id);
    // redo or a pasted copy can bring back a placeholder whose upload already ended
    for (const id of placeholders) engine.uploads.remove(id);
  });
  useEffect(() => engine?.subscribe(reconcile), [engine]);

  async function run(id: string, file: File) {
    if (!engine || !uploader) return;
    const controller = new AbortController();
    jobs.current.set(id, { file, controller });
    setUploads((current) => [...current.filter((item) => item.id !== id), { id, file, status: "uploading" }]);
    try {
      const image = await uploader(file, {
        signal: controller.signal,
        onProgress: (progress) => {
          if (controller.signal.aborted || !Number.isFinite(progress)) return;
          setUploads((current) =>
            current.map((item) => (item.id === id ? { ...item, progress: Math.max(0, Math.min(100, progress)) } : item)),
          );
        },
      });
      if (controller.signal.aborted) return;
      if (!isUrlAllowed(image.url, "image")) throw new Error(labels.uploadUrlRefused);
      engine.uploads.complete(id, { url: image.url, alt: image.alt ?? file.name, title: image.title });
      discard(id);
    } catch (error) {
      if (controller.signal.aborted) return;
      setUploads((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status: "error", error: error instanceof Error ? error.message : labels.uploadFailed } : item,
        ),
      );
    }
  }

  function upload(files: File[], position?: number) {
    if (!engine || !uploader) return;
    setUploadError(null);
    let at = position;
    for (const file of files) {
      if (!markdownImageTypes.includes(file.type) || file.size > maxImageBytes) {
        setUploadError(labels.uploadRejected(megabytes(maxImageBytes)));
        continue;
      }
      const id = `${uploadPrefix}-${nextId.current++}`;
      void run(id, file);
      engine.uploads.insert(id, labels.pendingUpload(file.name), at);
      at = undefined;
    }
  }

  function removeUpload(id: string) {
    discard(id);
    engine?.uploads.remove(id);
  }

  function retryUpload(id: string) {
    const job = jobs.current.get(id);
    if (job) {
      job.controller.abort();
      void run(id, job.file);
    }
  }

  return { uploads, uploadError, upload, retryUpload, removeUpload, cancelAll };
}
