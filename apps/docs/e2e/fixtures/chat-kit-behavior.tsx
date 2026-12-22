import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { AudioRecorder } from "@/components/control-ui/audio-recorder";
import { AudioVisualizer } from "@/components/control-ui/audio-visualizer";
import {
  DynamicNotification,
  DynamicNotificationContent,
  DynamicNotificationIsland,
  DynamicNotificationMessage,
  DynamicNotificationPill,
  DynamicNotificationReply,
  DynamicNotificationReplyInput,
  DynamicNotificationReplySubmit,
} from "@/components/control-ui/dynamic-notification";
import { DEFAULT_FILTER_OPERATORS, FilterBar } from "@/components/control-ui/filter-bar";
import { InlineAttachment, InlineAttachmentMedia } from "@/components/control-ui/inline-attachment";
import { InlineCitation, InlineCitationContent, InlineCitationTrigger } from "@/components/control-ui/inline-citation";
import { TaskList, TaskListContent, TaskListItem, TaskListTrigger } from "@/components/control-ui/task-list";
import {
  ToolApproval,
  ToolApprovalApprove,
  ToolApprovalBody,
  ToolApprovalDeny,
  ToolApprovalFooter,
  ToolApprovalTitle,
} from "@/components/control-ui/tool-approval";
import { Button } from "@/components/control-ui/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/control-ui/ui/popover";
import { Spinner } from "@/components/control-ui/ui/spinner";
import {
  UserAsk,
  UserAskDismiss,
  UserAskFooter,
  UserAskHeader,
  UserAskOption,
  UserAskOptionInput,
  UserAskPagination,
  UserAskQuestion,
  UserAskSubmit,
  UserAskTitle,
} from "@/components/control-ui/user-ask";

function DetailsPopover() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>Details</PopoverTrigger>
      <PopoverContent aria-label="Details">
        <Button>Inside the popup</Button>
      </PopoverContent>
    </Popover>
  );
}

function ToolApprovalPart() {
  const [approvals, setApprovals] = useState(0);
  const [denials, setDenials] = useState(0);
  const [sending, setSending] = useState(false);

  return (
    <>
      <ToolApproval
        disabled={sending}
        onApprove={() => {
          setApprovals((count) => count + 1);
          setSending(true);
        }}
        onDeny={() => setDenials((count) => count + 1)}
      >
        <ToolApprovalBody>
          <ToolApprovalTitle>Post to #revenue</ToolApprovalTitle>
          <DetailsPopover />
        </ToolApprovalBody>
        <ToolApprovalFooter>
          <ToolApprovalDeny />
          <ToolApprovalApprove />
        </ToolApprovalFooter>
      </ToolApproval>
      <output aria-label="Approvals">{approvals}</output>
      <output aria-label="Denials">{denials}</output>
    </>
  );
}

function UserAskPart() {
  const card = useRef<HTMLElement>(null);
  const [dismissals, setDismissals] = useState(0);
  const [answers, setAnswers] = useState("");

  return (
    <>
      <UserAsk ref={card} onDismiss={() => setDismissals((count) => count + 1)} onComplete={(next) => setAnswers(JSON.stringify(next))}>
        <UserAskHeader>
          <UserAskTitle />
          <UserAskPagination />
          <DetailsPopover />
        </UserAskHeader>
        <UserAskQuestion id="size" title="Which size?" defaultValue="small">
          <UserAskOption value="small">Small</UserAskOption>
          <UserAskOption value="large">Large</UserAskOption>
        </UserAskQuestion>
        <UserAskQuestion id="color" title="Which color?">
          <UserAskOption value="blue">Blue</UserAskOption>
          <UserAskOption value="red">Red</UserAskOption>
        </UserAskQuestion>
        <UserAskFooter>
          <UserAskDismiss />
          <UserAskSubmit />
        </UserAskFooter>
      </UserAsk>
      <button type="button" onClick={() => card.current?.setAttribute("data-from-caller", "")}>
        Mark the card
      </button>
      <output aria-label="Dismissals">{dismissals}</output>
      <output aria-label="Answers">{answers}</output>
    </>
  );
}

const LATE_SIZES = ["small", "medium", "large"];

function LateUserAskPart() {
  const [sizes, setSizes] = useState(["small", "large"]);
  const [asksMaterial, setAsksMaterial] = useState(false);
  const [answers, setAnswers] = useState("");

  return (
    <>
      <UserAsk onComplete={(next) => setAnswers(JSON.stringify(next))}>
        <UserAskHeader>
          <UserAskTitle />
          <UserAskPagination />
        </UserAskHeader>
        {asksMaterial ? (
          <UserAskQuestion id="material" title="Which material?">
            <UserAskOption value="wood">Wood</UserAskOption>
          </UserAskQuestion>
        ) : null}
        <UserAskQuestion id="size" title="Which size?">
          {sizes.map((size) => (
            <UserAskOption key={size} value={size}>
              {size}
            </UserAskOption>
          ))}
          <UserAskOptionInput label="Other" />
        </UserAskQuestion>
        <UserAskQuestion id="color" title="Which color?">
          <UserAskOption value="blue">Blue</UserAskOption>
        </UserAskQuestion>
        <UserAskFooter>
          <UserAskSubmit />
        </UserAskFooter>
      </UserAsk>
      <button type="button" onClick={() => setSizes(LATE_SIZES)}>
        Add medium
      </button>
      <button type="button" onClick={() => setSizes((current) => current.toReversed())}>
        Reverse sizes
      </button>
      <button type="button" onClick={() => setAsksMaterial(true)}>
        Ask for the material first
      </button>
      <output aria-label="Answers">{answers}</output>
    </>
  );
}

function CitationPart() {
  return (
    <p>
      Churn rose last week.{" "}
      <InlineCitation sources={[{ href: "https://a.example/report" }, { href: "https://b.example/report" }]}>
        <InlineCitationTrigger />
        <InlineCitationContent />
      </InlineCitation>
    </p>
  );
}

function NotificationPart() {
  const [replies, setReplies] = useState(0);

  return (
    <>
      <DynamicNotification
        defaultOpen
        onReply={({ clear }) => {
          setReplies((count) => count + 1);
          clear();
        }}
      >
        <DynamicNotificationIsland>
          <DynamicNotificationPill>Assistant</DynamicNotificationPill>
          <DynamicNotificationContent>
            <DynamicNotificationMessage>Dinner moved to eight.</DynamicNotificationMessage>
            <DynamicNotificationReply>
              <DynamicNotificationReplyInput />
              <DynamicNotificationReplySubmit />
            </DynamicNotificationReply>
          </DynamicNotificationContent>
        </DynamicNotificationIsland>
      </DynamicNotification>
      <output aria-label="Replies">{replies}</output>
    </>
  );
}

function FilterBarPart({ fieldIcon }: { fieldIcon?: ReactNode }) {
  return (
    <FilterBar.Root
      fields={[
        {
          id: "tag",
          label: "Tag",
          icon: fieldIcon,
          options: [
            { value: "bug", label: "bug" },
            { value: "docs", label: "docs" },
          ],
        },
      ]}
      operators={DEFAULT_FILTER_OPERATORS}
      defaultValue={[{ id: "a", fieldId: "tag", operatorId: "is", value: "bug" }]}
    >
      <FilterBar.Chips />
      <FilterBar.AddButton />
      <FilterBar.Clear>Effacer</FilterBar.Clear>
    </FilterBar.Root>
  );
}

const LEVEL_SAMPLES = [
  [0.1, 0.9, 0.2, 0.8, 0.3, 0.7],
  [0.9, 0.2, 0.8, 0.3, 0.7, 0.4],
];

function VisualizerPart() {
  const [sample, setSample] = useState(0);
  const [renders, setRenders] = useState(0);

  // Samples more than 250 ms apart do not scroll: the short delay leaves a busy machine time to stay under that.
  useEffect(() => {
    const timer = setTimeout(() => setSample(1), 50);
    return () => clearTimeout(timer);
  }, []);

  // Re-renders in the same task as the sample, so its scroll is still running.
  useLayoutEffect(() => setRenders(sample), [sample]);

  useEffect(() => {
    if (renders === 0) return;
    const track = document.querySelector('[data-control-family="audio-visualizer"][data-slot="track"]');
    document.body.dataset.scrollsAfterRender = `${track?.getAnimations().length}`;
  }, [renders]);

  return <AudioVisualizer levels={LEVEL_SAMPLES[sample] ?? []} points={6} style={{ width: 240, height: 40 }} data-renders={renders} />;
}

/** Mounts its content the way a streamed message does, and keeps the text of the very first commit. */
function StreamedIn({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    const observer = new MutationObserver(() => {
      target.dataset.firstCommit ??= target.innerText;
    });
    observer.observe(target, { childList: true });
    const timer = setTimeout(() => setMounted(true), 50);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={host} data-testid="streamed">
      {mounted ? children : null}
    </div>
  );
}

const parts: Record<string, ReactNode> = {
  "tool-approval": <ToolApprovalPart />,
  "user-ask": <UserAskPart />,
  "late-user-ask": <LateUserAskPart />,
  citation: <CitationPart />,
  notification: <NotificationPart />,
  "filter-bar": <FilterBarPart />,
  "loading-filter-bar": <FilterBarPart fieldIcon={<Spinner aria-hidden />} />,
  visualizer: <VisualizerPart />,
  recorder: <AudioRecorder errorLabel={(error) => `Enregistrement impossible (${error.name})`} />,
  "streamed-tasks": (
    <StreamedIn>
      <TaskList>
        <TaskListTrigger />
        <TaskListContent>
          <TaskListItem label="Read the brief" status="completed" />
          <TaskListItem label="Write the fix" status="active" />
        </TaskListContent>
      </TaskList>
    </StreamedIn>
  ),
  "streamed-question": (
    <StreamedIn>
      <UserAsk>
        <UserAskTitle />
        <UserAskQuestion id="size" title="Which size?">
          <UserAskOption value="small">Small</UserAskOption>
        </UserAskQuestion>
      </UserAsk>
    </StreamedIn>
  ),
};

/** Server markup whose image has already failed by the time React takes over. */
async function hydrateAfterImageFailure(host: HTMLElement) {
  const attachment = (
    <InlineAttachment name="Report">
      <InlineAttachmentMedia src="/missing.png" />
    </InlineAttachment>
  );
  host.innerHTML = renderToString(attachment);
  await host
    .querySelector("img")
    ?.decode()
    .catch(() => {});
  hydrateRoot(host, attachment);
}

const root = document.getElementById("root");
if (!root) throw new Error("Chat kit fixture root is missing");
const part = new URLSearchParams(location.search).get("part") ?? "";
if (part === "hydrated-attachment") void hydrateAfterImageFailure(root);
else {
  createRoot(root).render(<main style={{ maxWidth: 640, margin: "160px auto", padding: 16 }}>{parts[part] ?? "Unknown part"}</main>);
}
