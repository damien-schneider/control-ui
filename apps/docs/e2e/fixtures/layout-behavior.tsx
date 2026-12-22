import { type ReactNode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Autocomplete, AutocompleteInput } from "@/components/control-ui/ui/autocomplete";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/control-ui/ui/avatar";
import { Combobox, ComboboxInput, ComboboxInputGroup } from "@/components/control-ui/ui/combobox";
import {
  DockablePanel,
  DockablePanelContent,
  DockablePanelDragHandle,
  DockablePanelHeader,
  DockablePanelTitle,
} from "@/components/control-ui/ui/dockable-panel";
import { Flow, FlowBackground } from "@/components/control-ui/ui/flow";
import { InputGroupAddon } from "@/components/control-ui/ui/input-group";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/control-ui/ui/pagination";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/control-ui/ui/progress";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/control-ui/ui/resizable";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperTitle,
  StepperTrigger,
} from "@/components/control-ui/ui/stepper";
import { SwapText } from "@/components/control-ui/ui/swap";
import { TableOfContents } from "@/components/control-ui/ui/table-of-contents";
import { Tabs, TabsList, TabsPanel, TabsSurface, TabsTab } from "@/components/control-ui/ui/tabs";
import {
  Timeline,
  TimelineContent,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/control-ui/ui/timeline";
import { Toggle } from "@/components/control-ui/ui/toggle";
import { Tree, TreeItem, TreeItemLabel, TreeItemTrigger } from "@/components/control-ui/ui/tree";
import { FileExplorerBlock } from "@/src/registry/blocks/control-ui/file-explorer";

function DockableCase() {
  const [open, setOpen] = useState(false);
  const [placements, setPlacements] = useState<string[]>([]);
  const refEvents = useRef<string[]>([]);
  const [log, setLog] = useState("");
  const [appRenders, setAppRenders] = useState(0);

  useEffect(() => {
    const changeApp = (event: KeyboardEvent) => {
      if (event.key === "F2") setOpen(false);
      if (event.key === "F4") setAppRenders((count) => count + 1);
    };
    window.addEventListener("keydown", changeApp);
    return () => window.removeEventListener("keydown", changeApp);
  }, []);

  return (
    <div data-testid="workspace" className="relative h-[480px] w-[900px] border">
      <button type="button" onClick={() => setOpen(true)}>
        Open panel
      </button>
      <button type="button" onClick={() => setLog(refEvents.current.join(","))}>
        Read ref
      </button>
      <output aria-label="Placements">{placements.join(",")}</output>
      <output aria-label="Ref events">{log}</output>
      <output aria-label="App renders">{appRenders}</output>
      <DockablePanel
        open={open}
        onOpenChange={setOpen}
        onPlacementChange={(placement) => setPlacements((current) => [...current, placement])}
        ref={(panel) => {
          refEvents.current.push(panel ? "attach" : "null");
          return () => {
            refEvents.current.push("cleanup");
          };
        }}
        className="top-20 w-60"
      >
        <DockablePanelHeader>
          <DockablePanelDragHandle>
            <DockablePanelTitle>Inspector</DockablePanelTitle>
          </DockablePanelDragHandle>
        </DockablePanelHeader>
        <DockablePanelContent>Details</DockablePanelContent>
      </DockablePanel>
    </div>
  );
}

function RefCleanupCase() {
  const [mounted, setMounted] = useState(true);
  const [events, setEvents] = useState<string[]>([]);
  const [renders, setRenders] = useState(1);
  const record = useRef<string[]>([]);
  const [refs] = useState(() => {
    const observe = (name: string) => (node: HTMLElement | null) => {
      if (!node) throw new Error(`${name} was detached with null`);
      record.current.push(`+${name}`);
      return () => {
        record.current.push(`-${name}`);
      };
    };
    return {
      viewport: observe("viewport"),
      group: observe("group"),
      panel: observe("panel"),
      handle: observe("handle"),
      tab: observe("tab"),
      tabPanel: observe("tab-panel"),
      item: observe("item"),
      label: observe("label"),
    };
  });

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          record.current = [];
          setMounted(false);
          requestAnimationFrame(() => setEvents(record.current));
        }}
      >
        Unmount
      </button>
      <button
        type="button"
        onClick={() => {
          record.current = [];
          setRenders(renders + 1);
          requestAnimationFrame(() => setEvents(["rendered", ...record.current]));
        }}
      >
        Render {renders}
      </button>
      <output aria-label="Ref events">{events.toSorted().join(",")}</output>
      {mounted ? (
        <>
          <ScrollArea viewportRef={refs.viewport}>Content</ScrollArea>
          <ResizablePanelGroup ref={refs.group}>
            <ResizablePanel ref={refs.panel}>One</ResizablePanel>
            <ResizableHandle ref={refs.handle} />
            <ResizablePanel
              ref={(node) => {
                record.current.push(node ? "+inline panel" : "-inline panel");
              }}
            >
              Two
            </ResizablePanel>
          </ResizablePanelGroup>
          <Tabs defaultValue="one">
            <TabsList aria-label="Tabs">
              <TabsTab ref={refs.tab} value="one">
                One
              </TabsTab>
              <TabsTab value="two">Two</TabsTab>
            </TabsList>
            <TabsPanel ref={refs.tabPanel} value="one">
              First
            </TabsPanel>
          </Tabs>
          <Tree aria-label="Files">
            <TreeItem ref={refs.item} value="a">
              <TreeItemTrigger>
                <TreeItemLabel ref={refs.label}>a.ts</TreeItemLabel>
              </TreeItemTrigger>
            </TreeItem>
          </Tree>
        </>
      ) : null}
    </div>
  );
}

function TimelineCase() {
  return (
    <Timeline aria-label="Deploy">
      <TimelineItem state="error">
        <TimelineIndicator data-testid="failed">x</TimelineIndicator>
        <TimelineSeparator data-testid="last-separator" />
        <TimelineContent>
          <TimelineTitle>Deploy failed</TimelineTitle>
          <Timeline aria-label="Steps">
            <TimelineItem state="success">
              <TimelineIndicator data-testid="nested-passed">1</TimelineIndicator>
              <TimelineSeparator data-testid="nested-separator" />
              <TimelineContent>Build</TimelineContent>
            </TimelineItem>
            <TimelineItem state="neutral">
              <TimelineIndicator data-testid="nested-neutral">2</TimelineIndicator>
              <TimelineSeparator data-testid="nested-last-separator" />
              <TimelineContent>Upload</TimelineContent>
            </TimelineItem>
          </Timeline>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}

function StepperCase() {
  return (
    <Stepper defaultValue={0}>
      <StepperList aria-label="Create a project">
        <StepperItem step={0}>
          <StepperTrigger>
            <StepperIndicator />
            <StepperTitle>Details</StepperTitle>
            <StepperDescription>Name the project.</StepperDescription>
          </StepperTrigger>
        </StepperItem>
        <StepperItem step={1}>
          <StepperTrigger aria-label="Invite people">
            <StepperIndicator />
            <StepperTitle>Team</StepperTitle>
          </StepperTrigger>
        </StepperItem>
      </StepperList>
    </Stepper>
  );
}

const headings = [
  { id: "café", href: "#caf%C3%A9" },
  { id: "日本語", href: "/guide#日本語" },
  { id: "100%25", href: "#100%25" },
];

function TableOfContentsCase() {
  const [pageScrolls, setPageScrolls] = useState(false);
  return (
    <div className="flex gap-6">
      <button type="button" className="fixed end-6 top-6" onClick={() => setPageScrolls((scrolls) => !scrolls)}>
        Move scrolling
      </button>
      <div className="w-80">
        <div className={pageScrolls ? "contents" : "h-60 overflow-y-auto"}>
          {headings.map(({ id }) => (
            <section key={id} id={id} className="h-60">
              {id}
            </section>
          ))}
        </div>
      </div>
      <TableOfContents items={headings.map(({ id, href }) => ({ label: id, href }))} />
    </div>
  );
}

function SwapCase() {
  const [mounted, setMounted] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setMounted(true)}>
        Open
      </button>
      {mounted ? (
        <div style={{ transform: "scale(0.9)" }}>
          <SwapText>Follow this conversation</SwapText>
        </div>
      ) : null}
    </div>
  );
}

function ScrollCase() {
  return (
    <ScrollArea aria-label="Log" maxHeight="200px" className="w-60">
      <div className="h-[900px]">Log</div>
    </ScrollArea>
  );
}

let rowRenders = 0;

function TreeCase() {
  const output = useRef<HTMLOutputElement>(null);
  return (
    <div>
      <output ref={output} aria-label="Row renders" />
      <Tree
        aria-label="Files"
        onKeyUp={() => {
          if (output.current) output.current.textContent = String(rowRenders);
        }}
      >
        {Array.from({ length: 40 }, (_row, index) => `file-${index}`).map((file) => (
          <TreeItem key={file} value={file}>
            <TreeItemTrigger
              render={(props) => {
                rowRenders += 1;
                return <div {...props} />;
              }}
            >
              <TreeItemLabel>{file}</TreeItemLabel>
            </TreeItemTrigger>
          </TreeItem>
        ))}
      </Tree>
    </div>
  );
}

function AvatarCase() {
  return (
    <AvatarGroup
      aria-label="Contributors"
      style={{ "--cui-avatar-group-ring-size": "5px", "--cui-avatar-group-ring-color": "oklch(0.5 0.1 20)" }}
    >
      <Avatar>
        <AvatarFallback>A</AvatarFallback>
      </Avatar>
      <Avatar style={{ "--cui-avatar-group-ring-size": "1px" }}>
        <AvatarFallback>B</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  );
}

function FlowCase() {
  return (
    <div className="h-60 w-80">
      <Flow aria-label="Snapped flow" defaultNodes={[]} defaultEdges={[]} snapToGrid snapGrid={[16, 16]}>
        <FlowBackground gap={16} />
      </Flow>
    </div>
  );
}

function RootKnobsCase() {
  return (
    <>
      <Tabs
        defaultValue="one"
        style={{
          "--cui-tabs-browser-list-background": "oklch(0.9 0.05 20)",
          "--cui-tabs-browser-list-shadow": "0 0 0 3px oklch(0.5 0.1 20)",
          "--cui-tabs-browser-active-foreground": "oklch(0.4 0.1 20)",
          "--cui-tabs-trigger-height": "50px",
        }}
      >
        <TabsList aria-label="Files" variant="browser">
          <TabsTab value="one">one.ts</TabsTab>
          <TabsTab value="two">two.ts</TabsTab>
        </TabsList>
        <TabsSurface>
          <TabsPanel value="one">One</TabsPanel>
        </TabsSurface>
      </Tabs>
      <Tabs defaultValue="one" style={{ "--cui-tabs-xs-font-size": "9px" }}>
        <TabsList aria-label="Compact" size="xs">
          <TabsTab value="one">Compact</TabsTab>
          <TabsTab value="two">Other</TabsTab>
        </TabsList>
      </Tabs>
      <Pagination style={{ "--cui-pagination-link-active-foreground": "oklch(0.4 0.1 20)" }}>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#1" isActive>
              1
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  );
}

const EXPLORER_LOCATIONS = [
  {
    id: "home",
    label: "Home",
    entries: [
      {
        id: "docs",
        name: "docs",
        kind: "folder" as const,
        children: [
          { id: "guide", name: "guide.md", kind: "file" as const },
          { id: "readme", name: "readme.md", kind: "file" as const },
        ],
      },
      { id: "other", name: "other.md", kind: "file" as const },
    ],
  },
];

function ExplorerCase() {
  const [opened, setOpened] = useState<string[]>([]);
  return (
    <div className="h-[600px] w-[1100px]">
      <output aria-label="Opened">{opened.join(",")}</output>
      <FileExplorerBlock locations={EXPLORER_LOCATIONS} onOpenEntry={(_, path) => setOpened((current) => [...current, path.join("/")])} />
    </div>
  );
}

function ProgressCase() {
  return (
    <div dir={new URLSearchParams(location.search).get("dir") ?? "ltr"} className="w-[400px]">
      <Progress value={null} aria-label="Loading">
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </div>
  );
}

function ControlKnobsCase() {
  return (
    <>
      <Autocomplete items={["Paris"]} defaultValue="Paris">
        <AutocompleteInput
          aria-label="City"
          clearLabel="Clear city"
          style={{
            "--cui-field-affordance-background": "oklch(0.8 0.1 150)",
            "--cui-field-affordance-foreground": "oklch(0.3 0.1 150)",
            "--cui-field-affordance-shadow": "0 0 0 2px oklch(0.5 0.1 150)",
          }}
        />
      </Autocomplete>
      <Toggle showCheck defaultPressed style={{ "--cui-button-icon": "2rem" }}>
        Bold
      </Toggle>
    </>
  );
}

function PaginationCase() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#1" />
        </PaginationItem>
        {["1", "2", "3", "4", "5"].map((label) => (
          <PaginationItem key={label}>
            <PaginationLink href={`#${label}`} isActive={label === "2"}>
              {label}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="#3">Older posts</PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function FieldSiblingsCase() {
  return (
    <>
      <Combobox items={["Ada"]} defaultValue="Ada">
        <ComboboxInput aria-label="Plain" />
      </Combobox>
      <Combobox items={["Ada"]} defaultValue="Ada">
        <ComboboxInputGroup data-testid="group">
          <InputGroupAddon>@</InputGroupAddon>
          <ComboboxInput aria-label="With addon" />
        </ComboboxInputGroup>
      </Combobox>
    </>
  );
}

const cases: Record<string, () => ReactNode> = {
  avatar: AvatarCase,
  "field-siblings": FieldSiblingsCase,
  "control-knobs": ControlKnobsCase,
  explorer: ExplorerCase,
  progress: ProgressCase,
  dockable: DockableCase,
  flow: FlowCase,
  refs: RefCleanupCase,
  timeline: TimelineCase,
  pagination: PaginationCase,
  "root-knobs": RootKnobsCase,
  stepper: StepperCase,
  "table-of-contents": TableOfContentsCase,
  swap: SwapCase,
  scroll: ScrollCase,
  tree: TreeCase,
};

const Case = cases[new URLSearchParams(location.search).get("case") ?? ""];
const root = document.getElementById("root");
if (!(root && Case)) throw new Error("Unknown layout fixture case");
createRoot(root).render(
  <main className="p-6">
    <Case />
  </main>,
);
