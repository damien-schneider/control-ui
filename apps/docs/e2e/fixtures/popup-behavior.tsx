import { type ReactNode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useTextareaTriggerMenu } from "../../src/registry/hooks/use-textarea-trigger-menu";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "../../src/registry/sources/control-ui/ui/combobox";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../../src/registry/sources/control-ui/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../src/registry/sources/control-ui/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../../src/registry/sources/control-ui/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "../../src/registry/sources/control-ui/ui/navigation-menu";
import { Popover, PopoverContent, PopoverTrigger } from "../../src/registry/sources/control-ui/ui/popover";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../../src/registry/sources/control-ui/ui/responsive-dialog";
import {
  RichTooltip,
  RichTooltipClose,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipFooter,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "../../src/registry/sources/control-ui/ui/rich-tooltip";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../../src/registry/sources/control-ui/ui/sheet";
import { Toaster, toast, useToast } from "../../src/registry/sources/control-ui/ui/toast";
import {
  TriggerMenu,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuItem,
  TriggerMenuList,
} from "../../src/registry/sources/control-ui/ui/trigger-menu";

const entries = Array.from({ length: 60 }, (_, index) => `Entry ${index + 1}`);
const people = ["Sam", "Samuel"].map((label) => ({ id: label, label }));
const params = new URLSearchParams(location.search);

function TriggerMenuCase() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState("");
  const menu = useTextareaTriggerMenu(input, {
    triggers: [{ char: "@", items: people, insertText: (item) => `@${item.label}` }],
  });
  return (
    <div style={{ height: 2000, paddingTop: 200 }}>
      <button type="button">Before</button>
      <textarea
        ref={input}
        aria-label="Message"
        value={value}
        {...menu.getTextareaProps({ onChange: (event) => setValue(event.currentTarget.value) })}
      />
      <TriggerMenu open={menu.open} onOpenChange={menu.setOpen} anchorRect={menu.anchorRect} data-testid="people-menu">
        <TriggerMenuList id={menu.listId}>
          <TriggerMenuGroup>
            <TriggerMenuGroupLabel>People</TriggerMenuGroupLabel>
            {menu.items.map((item, index) => (
              <TriggerMenuItem
                key={item.id}
                id={menu.optionId(index)}
                active={index === menu.activeIndex}
                onClick={() => menu.select(item)}
              >
                {item.label}
              </TriggerMenuItem>
            ))}
          </TriggerMenuGroup>
        </TriggerMenuList>
      </TriggerMenu>
    </div>
  );
}

function ToastCount() {
  const { toasts } = useToast();
  return <output>{toasts.length} toasts</output>;
}

function PageBehind({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <>
      {children}
      <button type="button" style={{ position: "fixed", insetInlineStart: 16, insetBlockEnd: 16 }} onClick={() => setCount(count + 1)}>
        Page action {count}
      </button>
    </>
  );
}

const cases: Record<string, () => ReactNode> = {
  "dialog-modality": () => (
    <PageBehind>
      <Dialog modal={params.get("modal") === "true"} disablePointerDismissal>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Notes</DialogTitle>
        </DialogContent>
      </Dialog>
    </PageBehind>
  ),
  "sheet-modality": () => (
    <PageBehind>
      <Sheet modal={params.get("modal") === "true"} disablePointerDismissal>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent>
          <SheetTitle>Notes</SheetTitle>
        </SheetContent>
      </Sheet>
    </PageBehind>
  ),
  "responsive-dialog-cancel": () => (
    <ResponsiveDialog
      onOpenChange={(open, details) => {
        if (!open) details.cancel();
      }}
    >
      <ResponsiveDialogTrigger>Open</ResponsiveDialogTrigger>
      <ResponsiveDialogContent>
        <ResponsiveDialogTitle>Unsaved draft</ResponsiveDialogTitle>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  ),
  "rich-tooltip-cancel": () => (
    <RichTooltip
      onOpenChange={(open, details) => {
        if (!open) details.cancel();
      }}
    >
      <RichTooltipTrigger>Hint</RichTooltipTrigger>
      <RichTooltipContent>
        <RichTooltipTitle>Try this</RichTooltipTitle>
        <RichTooltipClose />
      </RichTooltipContent>
    </RichTooltip>
  ),
  "rich-tooltip-long": () => (
    <RichTooltip>
      <RichTooltipTrigger>Hint</RichTooltipTrigger>
      <RichTooltipContent>
        <RichTooltipTitle>Release notes</RichTooltipTitle>
        <RichTooltipDescription>{[...entries, ...entries, ...entries].join(" ")}</RichTooltipDescription>
        <RichTooltipFooter>
          <RichTooltipClose />
        </RichTooltipFooter>
      </RichTooltipContent>
    </RichTooltip>
  ),
  "drawer-right": () => (
    <Drawer side="right">
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Filters</DrawerTitle>
      </DrawerContent>
    </Drawer>
  ),
  "drawer-bottom": () => (
    <Drawer>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerBody>
          <p className="h-60">Choose what to see.</p>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  ),
  "drawer-snap": () => (
    <Drawer snapPoints={[0.4, 1]}>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Places</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          {entries.map((entry) => (
            <div key={entry}>{entry}</div>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  "dropdown-side": () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full">Open</DropdownMenuTrigger>
      <DropdownMenuContent side="right">
        <DropdownMenuItem>
          Rename<DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  "navigation-long": () => (
    <NavigationMenu className="fixed top-0">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
          <NavigationMenuContent>
            {entries.map((entry) => (
              <NavigationMenuLink key={entry} href={`#${entry}`}>
                {entry}
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  ),
  "combobox-cancel": () => (
    <Combobox
      multiple
      items={entries}
      defaultValue={["Entry 1"]}
      onValueChange={(value, details) => {
        if (value.length === 0) details.cancel();
      }}
    >
      <ComboboxInput aria-label="Entry" />
      <ComboboxContent>
        <ComboboxList>
          {(entry: string) => (
            <ComboboxItem key={entry} value={entry} disabled={entry === "Entry 1"}>
              {entry}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  "popover-class": () => (
    <Popover>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent className={(state) => (state.open ? "consumer-open" : "consumer-closed")}>Details</PopoverContent>
    </Popover>
  ),
  "toast-side": () => (
    <Toaster side="top" align="center" data-testid="toaster">
      <button
        type="button"
        onClick={() => {
          for (const entry of ["One", "Two", "Three"]) toast(entry);
        }}
      >
        Notify
      </button>
      <ToastCount />
    </Toaster>
  ),
  "trigger-menu": () => <TriggerMenuCase />,
};

const root = document.querySelector("#root");
if (!root) throw new Error("Missing fixture root");
document.documentElement.dir = params.get("dir") ?? "ltr";
createRoot(root).render(cases[params.get("case") ?? ""]?.());
