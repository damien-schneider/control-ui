import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ChatComposerAttachment } from "./chat-composer-attachment";

test("an image preview loads before it is scrolled to, because its box takes its width from the image", () => {
  const html = renderToStaticMarkup(<ChatComposerAttachment name="photo.png" previewUrl="/photo.png" />);
  expect(html).toContain('src="/photo.png"');
  expect(html).not.toContain('loading="lazy"');
});

describe("attachment upload progress", () => {
  test("reports known progress and reveals the uploaded portion of the content", () => {
    const html = renderToStaticMarkup(<ChatComposerAttachment name="report.pdf" status="uploading" progress={64} />);
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-label="Uploading report.pdf"');
    expect(html).toContain('aria-valuenow="64"');
    expect(html).toContain("inline-size:36%");
    expect(html).not.toContain('data-control-family="spinner"');
  });

  test("unknown progress stays indeterminate rather than reporting zero", () => {
    const html = renderToStaticMarkup(<ChatComposerAttachment name="report.pdf" status="uploading" />);
    expect(html).toContain('role="progressbar"');
    expect(html).not.toContain("aria-valuenow");
    expect(html).not.toContain("Uploading 0%");
    expect(html).toContain('data-control-family="spinner"');
  });

  test("completion and failure clear the veil even when the host retains its last progress value", () => {
    for (const status of ["uploaded", "error"] as const) {
      const html = renderToStaticMarkup(
        <ChatComposerAttachment name="report.pdf" status={status} progress={64} errorLabel="Retry the upload" />,
      );
      expect(html).not.toContain('role="progressbar"');
      expect(html.includes("Retry the upload")).toBe(status === "error");
    }
  });

  test("a host can localize what the upload announces", () => {
    const html = renderToStaticMarkup(
      <ChatComposerAttachment
        name="rapport.pdf"
        status="uploading"
        progress={64}
        uploadingLabel={(name) => `Envoi de ${name}`}
        uploadingDescription={(progress) => `Envoi ${progress ?? 0} %`}
      />,
    );
    expect(html).toContain('aria-label="Envoi de rapport.pdf"');
    expect(html).toContain("Envoi 64 %");
    expect(html).not.toContain("Uploading");
  });
});
