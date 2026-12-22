# Changelog

Changes to the components, skins, and the `@ctrl-ui/react` package. While Control UI is on 0.x, a minor version can break an API or a skin contract; those changes are listed under **Breaking**. Docs-site-only changes are left out.

## Unreleased

A pass over every component, skin, and block: more of each component can be set from outside, and keyboard, focus, right-to-left, and phone behaviour is fixed throughout.

**Breaking**

- `EmailMarkdown` no longer renders raw HTML found in the Markdown source, and needs the `@lezer/markdown` peer.
- `MarkdownEditor`, and the discussion block that contains it, need the `@lezer/markdown` peer.
- `MarkdownEditor`: a custom engine's upload placeholders implement `insert(id, label, at)` and `ids()`. `has()` is gone.
- `MarkdownEditor`: a custom part reads the text with `useMarkdownSource()`. `useMarkdownEditor()` no longer returns `markdown` and `setMarkdown`.
- `Dialog` and `Sheet` draw no backdrop when `modal` is `false` or `"trap-focus"`.
- `Drawer`: `side="left"` and `side="right"` are physical sides in right-to-left layouts. `Sheet` keeps logical sides.
- `RichTooltipContent` is a flex column, so `grid-cols-*` classes on it have no effect.
- `ContextMenu`: the check and radio marks are `[data-slot="item-indicator"]` elements, without the `span` that wrapped them.
- `PhoneInput`: the root carries `data-field-kind="phone-input"` instead of `"input-group"`, so its own knobs apply.
- `DockablePanel` is named by its title, and `onPlacementChange` fires only when the side changes.
- `ModelSwitcher`: the trigger's accessible name is `Model: <model> <level>`. Tests that query it by name need the new text. A disabled switcher leaves its values out of the submitted form, like a native control.
- `TeamChatBlock` fills the viewport and clips what overflows, like the other app blocks. `layout="contained"` keeps it at its container's size.
- `lib/listbox-name` exports `nameListboxAfterOwner` in place of `listboxNameRef`. In a project that installs the source, update `Autocomplete`, `Combobox`, and `Select` together.
- `StepperTrigger` sets no default `aria-describedby`.
- Pagination: the active link takes its text colour from `--cui-pagination-link-active-foreground`. `--cui-pagination-link-foreground` no longer reaches it.
- `Tabs`: set `--cui-tabs-border-color` for a browser tab list on `Tabs`, not on `TabsList`.
- Code blocks without a title have the role `group` instead of `region`.
- Component recipes are in `@layer components.recipes` instead of `components`. A skin or app rule in `components`, in a later layer, or in no layer now wins over a recipe whatever its specificity, so a rule that used to lose may now show.
- Component recipes find their parts by the class `cui-<family>`, which every part now carries beside `data-control-family`. If you install the source, update all components together: an older one lacks the class and loses its styling. An element of your own that carries `data-control-family` needs the class too.
- `cn` no longer accepts a function, which it used to drop. Use `stateClassName` for a `className` that depends on a component's state.
- With reduced motion, components have `transition-property: none`. Setting only `transition-duration` no longer brings a transition back; `data-motion-essential` still does.

**Added**

- Every component part forwards its DOM props and `ref`, and exports its props type. Internal parts that stay closed are listed in a test.
- `SidebarProvider`: `labels` translates every sidebar part in one place. `SidebarRail` takes `getAriaValueText`, and `SidebarContent` takes all `ScrollArea` props.
- `InfiniteCanvas`: `gridGap` sets the grid spacing. `FlowBackground` takes `gap`, `size`, and `offset`.
- `ToolApproval`: `disabled`, and a `shortcut` on its two buttons. Approve shows the visitor's own platform key. `UserAskDismiss` and `UserAskSubmit` take `shortcut` too.
- `PhoneInput` loads country flags on demand, which takes about 52 kB (gzip) off the first load.
- `Toaster`: `side`, `align`, and `children` rendered inside its provider, where `useToast` works. A toast can be swiped away to either side.
- Email templates: `copy` rewords or translates every sentence, with `lang` and `browserLabel` beside it.
- `scatterChart`: `sizeLabel` and `formatSize` for the tooltip. `UserAskSubmit`: `continueLabel` and `submitLabel`. `ThinkingLevelRamp`: `unsetLabel`.
- `LevelMeter`: `formatValue` sets the announced text.
- `ScrollArea`: `mask` takes `"x"` or `"y"` to fade one axis only.
- `ScrollArea`: `scrolls={false}` leaves the content to the layout around it. `TabsSurface`: `framed={false}` drops the frame. Both keep their content mounted when that changes.
- `InputOTP`: `onValueInvalid`, `normalizeValue`, `inputMode`, and `autoComplete`. `Form`: `onFormSubmit` and `actionsRef`. `Field`: `dirty`, `touched`, and `actionsRef`.
- `Accordion`: `keepMounted` and `hiddenUntilFound`. `CollapsibleContent`: `hiddenUntilFound`. `StepperItem`: `completed`.
- `MarkdownEditor`: `MarkdownEditorUndo`, `MarkdownEditorRedo`, and `MarkdownEditorSourceToggle`, more translatable labels, and Alt+F10 to reach the bubble menu.
- `ColorPickerWheelThumb`, `CommandDialog` `contentProps`, positioning props on `NavigationMenuViewport`, `ThinkingLevelRamp` root props, `ModelSwitcher` `otherMakersLabel`, `AudioRecorder` `errorLabel`, and `AudioDeviceSelect` `unnamedDeviceLabel`.
- `Text`: `size="inherit"` follows the text around it, such as a menu item whose size the skin sets.
- `lib/merge-refs` exports `mergeRefs` and `useMergedRefs`. `lib/cn` exports `stateClassName`.
- `AgentRunBlock`, `CodingAgentBlock`, `SettingsBlock`, `FileExplorerBlock`, and `TeamChatBlock` accept all `SidebarProvider` props.
- 48 new knobs, covering the parts that painted without one: avatar group overlap, citation icon overlap, badge hover, browser tabs, button group text, code diff gutters, color picker rings, context meter, dropzone, emoji search and skin tone, popup handle, range labels and ticks, spinner size, table header, thinking level, and thread rail lines.
- Typography knobs accept `normal` and `bold`, and line-height knobs accept lengths and percentages.

**Changed**

- Skeletons take their colour from the text colour at 10%, so they stay visible in every skin. They are slightly darker in most light themes and lighter in Windows 98 and XP.
- Skins: Sketch popups have a drawn outline. Rig fields, dark Refined fields, and XP checkboxes have clearer edges. Cuicui badges, checkboxes, switches, and sliders and Liquid Metal labels meet the contrast targets. Modern Apple's dark popovers are darker, its docked panels less translucent, and its quiet and tone texts deeper. Linear's placeholders and dark submenu arrows and XP's checkmarks are easier to see.
- Flat chat messages move their actions to a line below the text on narrow touch screens, and that toolbar has rounded corners, set by `--cui-chat-message-actions-radius`.
- `shadcn add` installs less: `DockablePanel` no longer brings `Sidebar`, and `ThreadRail`, `ChatComposer`, and `ChatLayout` no longer bring `ChatMessage`.
- `Context`: the segments and their legend dots take the chart hues, so neighbours are easy to tell apart. The legend's texts share one baseline.
- `Popover` and other popups opened as a phone drawer keep the popover's surface instead of the page's, and the header text stays centred beside the close button.

**Fixed**

- Knobs set on an `Alert` with a tone, on a select, combobox, or autocomplete, and on a component's root in nine skins are no longer overridden.
- The Liquid Metal runtime attaches in consumer apps, which previously got no shader.
- `Flow` keeps the theme's background when the system is in dark mode.
- `TableOfContents` keeps following the page when its sections are replaced, or another container starts scrolling them, after it mounted.
- An `Item` keeps its border while a text field inside it has focus.
- Hovering the options of an open select or menu restyles fewer elements.
- The Liquid Metal rim follows a control's corners in every `corner-shape`, instead of stopping short of rounded ones.
- Rig draws a control's border along its cut corners, and the segments of a `ButtonGroup` meet without notches, also in browsers without `corner-shape` such as Firefox and Safari.
- The macOS skin blurs what is behind menus, selects, and popovers in Firefox and Safari, where they were see-through.
- Code blocks keep their colors on a slow device. Highlighting stopped partway through a line after half a second, which also miscolored the lines below. Lines over 20,000 characters stay plain.
- In Firefox, losing the pointer in the middle of a drag no longer breaks `ChatWorkspace`, `Sidebar`, `DockablePanel`, `InfiniteCanvas`, or `Switch`.
- In the macOS, Windows 98, and XP skins, a `Badge` stays readable on a highlighted option of a menu or list.
- The check mark of a selected `Combobox` option takes the option's highlight color, as it does in `Select`.
- Windows 98 and XP keep their control font on controls. A sidebar or tabs no longer spreads it to the page they hold.
- `MarkdownEditor`: the cursor beside a table or a rule shows in dark mode.
- `PageLayout`: a skin change that moves scrolling between the page and its inset keeps the reader's place instead of jumping to the top, and keeps what the page holds, such as a half-filled form.
- `Calendar` and `InputOTP` narrow with their container instead of spilling out of it, and `Pagination` wraps.
- `ChatComposer`, `MarkdownEditor`, and mention menus ignore Enter while an input method is composing. The composer clears when a message is sent, not when the reply ends, and keeps focus on Send.
- `MarkdownEditor` opens a document as source when the rich view could not save it without a loss, such as a heading inside a list item. The check now compares the blocks a strict parser reads before and after saving. The rich view keeps repeated and leading line breaks, line breaks and wrapped text in list items and tasks, lists that mix bullets and tasks, and list items that start with a list, a quote, or a code block.
- `MarkdownEditor` opens long documents much faster: 4,000 short paragraphs took about 2 seconds and now take under 0.1. Tasks nested 100 deep took about 1.3 seconds and now take about 0.1.
- `MarkdownEditor` redraws only the task that changes. Every key press, caret move, and drag used to redraw every checkbox in the document. The toolbar redraws only when the state it shows changes.
- `MarkdownEditor` keeps the text of malformed tables. A row with more cells than its table, or a row outside the list item that holds the table, opens as source. Saving no longer adds blank lines around tables, and a link definition under a task is no longer lost.
- `MarkdownEditor` keeps the tabs of code inside lists, which it saved as spaces. A tab at the end of a line in a list no longer becomes a line break.
- `MarkdownEditor`: text typed right after a link or a mention is no longer part of it. A link applied with nothing selected shows its address.
- `MarkdownEditor` without `onUploadImage` lets a dropped file reach a surrounding `Dropzone`, and a file nobody takes no longer replaces the page.
- `EmailMarkdown` renders brackets in link text, however deep they nest, link definitions inside quotes and lists, loose lists in quotes, and escaped pipes in table cells. A link whose text is itself an address keeps its own destination.
- The contrast data in the registry (`contrast-anatomy.json`) covers parts that take their colour from a state, such as steppers, page links, checkboxes, and menu descriptions, and measures hover and press states with the colours they really show.
- `SidebarMobileNav`: the icons of its items are visible. They were transparent in every skin.
- Contrast of hovered, pressed, and open parts: the solid button in Linear, Rig dark, and Liquid Metal light, a highlighted danger item in Linear light, danger and primary buttons without a fill in Mastra, Linear, and Modern Apple, ghost badges in Windows 98 and XP dark, and the action button on a selected sidebar row in Windows 98 and XP. In those skins, `--destructive-text`, `--primary-text`, or `--muted-foreground` changes slightly.
- Rig: a solid danger button follows `--destructive` instead of `--primary`.
- Copy buttons, `SidebarTrigger`, and the `UserAsk` arrows are marked `data-icon-only`. In Windows 98 and XP they no longer stretch to the width of a text button.
- `ToolApproval` shortcuts act only while focus is inside the card, not inside a popup it opened.
- `Drawer` places `snapPoints` correctly. `ResponsiveDialog` and `RichTooltip` honour a cancelled close, and `Combobox` recovers from a cancelled clear.
- `Sidebar`: closing the mobile menu leaves focus where a choice inside it put it.
- `Sidebar`: dragging the rail sets a whole number of pixels. It could save a width such as `300.5px`, with a blurred edge.
- `MarkdownEditor`: dropping a block below the last one, or moving it there with Alt+Down, no longer saves blank lines above it. A block is no longer copied when the selection moves while it is dragged.
- `Switch`: a click right after a drag is no longer lost. `Dropzone` no longer stays in its dragging state.
- `Tree`, `CodeBlock`, and `AudioRecorder` do far less work: a key press in a 1,000-row tree went from about 30 ms to 5 ms, and code grammars load on demand.
- Adding or removing an element no longer makes the browser restyle everything after it. On a chat page, one inserted element restyled 2,863 others and now restyles 5. Apps that stream messages or filter long lists gain the most.
- `ScrollArea`: moving keyboard focus in or out no longer restyles all of its content. Reopening a menu inside one takes about half the time.
- `Resizable`: pointing at a handle no longer restyles the whole page, and a drag keeps its cursor and keeps going over an iframe.
- Browsers now try only a component's own rules on each of its parts, instead of the rules of every component. On our Chart page, a theme switch takes well under half the time in Safari's engine and about a third less in Chromium. With reduced motion on, Safari also no longer works out each style twice.
- Opening a menu, a dialog, or a tab, scrolling to the end of a list, and dragging the sidebar no longer make the browser restyle parts elsewhere on the page. In our test, dragging the sidebar beside a 1,000-row tree went from about 700 ms of style work to about 60 ms.
- In Safari's engine, adding an element or moving focus beside long content no longer restyles that content. Next to a 1,000-row tree, one added element took over a second and now takes under 15 ms. In Chromium, adding one at the start of a list took up to 300 ms and now takes about 5 ms.
- In Safari's engine, a disabled, checked, or focused control that appears or goes away no longer restyles the whole page. On our components page, with about 5,500 elements, each one took close to a second.
- Moving keyboard focus to the `Sidebar` rail no longer restyles the whole page in Chromium, which took about 180 ms beside a 1,000-row tree.
- Dragging a `Sidebar`, `Resizable`, or `ChatWorkspace` edge beside a long `Tree` lays out only the rows on screen. With 1,000 rows, layout takes about a third of the time per step. The rest follow once the drag ends.
- `Sidebar`: cancelling a resize with Escape and then letting go of the rail no longer collapses the sidebar.
- `ChatMessage`: the actions show while keyboard focus is in the message. They used to stay invisible with focus on them.
- A track highlight no longer takes its hover color when the pointer is on a choice that is disabled.
- `Separator`, and the titles and descriptions of `Drawer`, `Sheet`, `Popover`, `RichTooltip`, and `Context`, apply a `className` given as a function. They used to drop it.
- `MarkdownEditor`: grabbing a block no longer restyles the whole document. In a 200-task list it takes about 10 ms instead of about 180 ms. Its styles now ship with the component's CSS, not in a `<style>` tag added at run time.
- Code blocks and diffs follow the rounded corners of the tabs or panel around them, and scrollbars stop short of rounded corners.
- The close button of a dialog or a toast, and the search field and footer of an `EmojiPicker` in a popover, follow the popup's rounded corners.
- In Safari, arrow keys show the focus ring again after a click, in `Tabs`, `Toolbar`, `Tree`, `Calendar`, `RadioGroup`, `Menubar`, `NavigationMenu`, and every other group that moves focus itself.
- `MarkdownEditor`: in Safari, and in browsers on phones, an image inserted while the editor is not focused uploads. It used to vanish.
- In Safari, a Markdown heading after another one keeps the extra space above it.
- The liquid `DynamicNotification` shows the right part of the scene behind it in Safari, with its images. The scene was drawn at the wrong scale, and images were missing from it.
- `InfiniteCanvas` brings an element reached with Tab into view at the right place, also right after a pan or a zoom.
- The Liquid Metal skin draws its metal rims in browsers that have WebGL2 on the page but not off screen, such as Safari 16 and WebKit on Linux. It used to throw an error there.
- The Liquid Metal rims shine and flow on phones and other devices whose graphics chip runs medium precision in 16 bits. They used to be flat, dark, and still there.
- Windows XP: the frame of dialogs and the chat window follows the rounded title bar. The window's background used to show beside its corners.
- Windows XP: the conversation's scrollbar sits beside the messages instead of under the composer, and lists no longer reserve an empty strip for a scrollbar they do not show. The label on a plain `Slider` stays readable over its fill.
- `ModelSwitcher` reads Bedrock and weights-file ids: `us.anthropic.claude-sonnet-4-5-20250929-v1:0` is "Claude Sonnet 4.5".
- `ThreadRail`: the preview stays inside a phone's width.
- `UserAsk`: answers and questions are numbered in the order they read. One that arrives late, or a list that is reordered, no longer leaves a number key picking the wrong answer, and a question added earlier does not take over the open one.
- `FilterBar`: editing a filter marks its current value, operator, or field in the list.
- `FileExplorerBlock`: double-clicking a search result opens it.
- `Progress`: the indeterminate bar moves without laying out the page on every frame.
- `Autocomplete`: the `--cui-field-affordance-*` knobs set on the input reach its clear button. `Toggle` and `ToggleGroup`: the check follows `--cui-button-icon`.
- `ChatLayout` and `ChatWorkspace` keep square corners in square skins, and Mastra's round fields no longer round off the task list, the colour area, or the gradient preview.
- `IconPicker`: the colours wrap onto a second row instead of scrolling out of view.
- Liquid Metal: the rim of a joined control follows its own corners, so the ends of a button group match.
- Cuicui: every solid button gets the gradient, including Send and Approve. Danger and primary buttons keep their text colour, and link buttons lose their pill.
- Linear: primary badges are readable in light mode.
- `Kbd` takes its host's text colour in solid buttons and highlighted menu rows, so shortcuts stay readable in every skin.
- `Alert` descriptions with a tone, the file type on `ChatComposerAttachment`, and the description of a selected `UserAsk` option meet the contrast targets.
- Popups keep visible edges in forced-colors mode, long menu labels wrap, and shortcuts are ordered correctly in right-to-left text.
- A word too long for its line, such as a URL or a file path, wraps instead of leaving the component. This covers `Markdown`, `Card`, `Field`, `Label`, `Item`, `Accordion`, `Collapsible`, `Stepper`, `Breadcrumb`, `Dialog`, `Popover`, `InlineCitation`, choice groups, and the chat blocks. The theme sets `overflow-wrap: break-word` on `body`.
- `CardHeader`: a truncated line shortens instead of widening the card, and wide actions leave the title room.
- Code blocks and code diffs clip their frame, so in Safari a narrow one can no longer slide sideways onto empty space.
- `ScrollArea`: in WebKit on Linux, which Tauri apps run in, scrolling away from the edge of a long list no longer redraws every row on screen with each pixel. The fade grows in four steps there.
- A quick drag on a busy page ends where the pointer let go. A `MarkdownEditor` table column could land one place short or not move, a `ResizableFloatingPanel` could keep a size from the middle of the drag, and a shape drawn on the Design canvas could end too early.
- `ChatComposerAttachment`: image previews load straight away. Their box takes its width from the image, so in Safari a preview that loaded on scroll pushed the attachments after it aside.
- `Button`, `Toggle`: hovered and pressed `surface` buttons tint the fill they already have instead of replacing it with a tint of the page, so a pressed toggle is easy to tell apart in dark mode.
- `Card`: a header with only a title and an action lines the two up on one centre line.
- `CodeDiff`: context lines start in the same column as added and removed ones.
- `LevelMeterScale`: on a short meter the labels without room are left out instead of printed over each other. The ends always stay.
- `PageLayout`: a sticky header no longer covers the top border and focus ring of the first item under it.
- `RadioGroup`, `CheckboxGroup`: choice cards keep the gap between them in skins that move a hover highlight.
- `RichTooltip`: no longer wider than the container it opens in, so its close button stays in reach on a phone.
- `Table`: with `stickyHeader`, the sides that hide columns fade like in any other table.
- `Tabs`: the selected pill no longer stays in its old place when `variant` or `size` changes.
- Popup items with several texts in a row break between words, not inside them.
- `--scale-orange-11` and `--scale-orange-12` are orange on sRGB screens in light mode, not red.
- `Mixer` (channel strip): fades at the edge it can still scroll towards.
- `ColorPicker`: the hue no longer shows at the area's rounded corners. `IconPicker`: the colours line up with the icon columns.
- `Combobox`, `Autocomplete`: the value has the same weight as in `Input`, and the button the same inset, with or without an `InputGroup`.
- `DockablePanel`: the phone drawer no longer adds a gap under its header.
- `PageActions` wraps on narrow screens instead of squeezing a control.
- `Pagination`: on phones, the words "Previous" and "Next" give way to their arrows when the row would wrap. The links keep their names.
- Text fields end a cut-off value or placeholder with an ellipsis.
- Charts: a reference label sits clear of its line.
- `SidebarMenuButton`, `SidebarGroupLabel`: an avatar inside keeps its badge whole.
- `ChatComposer`: a narrow one-line composer moves its tools above the message instead of dropping the send button alone. A Markdown editor keeps a gap to the toolbar under it.
- `MarkdownEditor`: the source view is as tall as the rich view, and the toolbar fades at the edge it can still scroll towards.
- `ToolApproval`: the risk badge lines up with the first line of the title.
- `TranscriptDivider` keeps its side rules when the label wraps.
- `ChatWorkspace`: the floating panel's shadow is softer and no longer cut off at the frame.
- Email: the logo shrinks on narrow screens instead of widening the message.
- `Button`, `Toggle`: a pressed `ghost` one shows its fill.
- Charts: a reference label keeps a thin halo, so a line that crosses it stays readable.
- `EmojiPicker`: on phones all categories fit without scrolling, and recent emoji share the grid's columns.
- `SidebarMenuBadge` is centred on the taller rows of touch screens.
- `MarkdownEditor`: inside a composer it draws no second frame, and the toolbar's scrollbar shows only while it scrolls. Until the editor has loaded, the plain text in its place uses the same font and spacing, and a click or tab into it carries over to the editor.
- Windows 98 and XP: on touch screens the close button of a dialog or drawer is square, not a tall sliver.
- `Context`: a header too narrow for both its texts puts them on two lines, each whole.
- `FilterBar`: a removed filter leaves even if something in it, such as a spinner, never stops moving. Icons take the size of other popup icons.
- `Flow`: the attribution keeps clear of the canvas edge.
- Blocks: Discussion keeps its height while its editor loads, the Design canvas selection shows on any artboard, and the Agent run header wraps its status under the title.

## 0.17.0 (2026-12-06)

- `InfiniteCanvas`: `grid="none"` paints a plain surface for editors whose content draws its own backdrop. The camera then skips the per-frame background writes while panning and zooming. The default stays `"dots"`. The root emits `data-grid`.

## 0.16.0 (2026-11-29)

- `ToggleGroup`: `indicator="slide"` draws the selection as one thumb that slides to the pressed item, like `Tabs`. The pressed item drops its own fill and keeps its pressed text colour. The thumb follows resizes, does not animate on first paint, and moves instantly under reduced motion. A group with `multiple` keeps painting each pressed item itself.
- Skins: `indicators: { "toggle-group": "slide" }` makes the slide the default for every toggle group. The `ToggleGroupIndicator` type (`"none" | "hover" | "slide"`) is exported from `toggle`.
- The toggle thumb takes its paint from the existing `--cui-track-highlight-*` knobs on `[data-control-family="track-highlight"]`.

## 0.15.0 (2026-11-27)

- `Tree`: `expandOnClick={false}` lets a row that has children open on click or Enter without expanding. The chevron and arrow keys still expand it. The default stays `true`, so existing trees behave as before.

## 0.14.0 (2026-11-26)

- `CodeDiff`: line numbers become toggle buttons when `onSelectedLinesChange` is set. Select by click, drag, Shift or Cmd/Ctrl-click, Enter or Space, and Shift+Arrow.
- `CodeDiff`: `annotations` and `renderAnnotation` place a full-width row after a line.
- `CodeDiff`: `ignoreWhitespace`, `header={false}`, and `maxHeight="none"` let a page of diffs scroll as one.
- `lib/diff` exports `buildDiffFromFiles`, `linesInRange`, `DiffLineRange`, `DiffLinePoint`, and `CodeDiffAnnotation`.
- New knobs for selected lines, gutter hover, and annotation background.

## 0.13.2 (2026-11-25)

- `Tabs`: scrollable tab lists fade their hidden edges.

## 0.13.1 (2026-11-25)

- The remaining text glyph icons go through the skin `icons` slot.

## 0.13.0 (2026-11-25)

- Skins can replace every component icon: `ControlUiSkin.icons` maps `SkinIconName` keys to icon components. Unset keys keep each component's default.
- `useSkinIcon(name, Fallback)` and `SkinIcon` resolve instance props, then skin icons, then the default.
- `Spinner` is now a client module.

**Breaking**

- `MarkdownEditorFormatAction` takes `icon` (a `SkinIconName`) and `fallbackIcon` instead of `Icon`.

## 0.12.3 (2026-11-24)

- `Chat`: the conversation scrolls from anywhere beside the composer.

## 0.12.2 (2026-11-24)

- `Chat` and `Sidebar`: changing values stay live in WebKit, and the jump button shows when a reply is streaming.

## 0.12.1 (2026-11-24)

- `CodeDiff`: proposals open at full length, rewrites show no chips, and gap labels are plain text.
- `Activity`: a running group's state no longer leaks onto the steps nested in it.

## 0.12.0 (2026-11-24)

**Breaking**

- `ButtonGroupSeparator` is removed. Seams between segments are automatic in both join modes.
- `--cui-button-group-separator-background` is renamed to `--cui-button-group-separator-color` and now colors the seam borders.

## 0.11.4 (2026-11-24)

- `ButtonGroup`: joined segments are framed instead of overlapping.

## 0.11.3 (2026-11-22)

- Skins: badges, tabs, sliders, and the composer fit their container's corner.
- `MarkdownEditor` live preview: an added empty line between blocks is kept, block gaps stay still, heading marks are revealed, and phantom rich edits are gone.

## 0.11.2 (2026-11-21)

- `MarkdownEditor` live preview runs its extensions inside table cells.

## 0.11.1 (2026-11-21)

- `MarkdownEditor` live preview accepts CodeMirror extensions.
- Skins: the glass dock veil is back on cuicui, liquid-metal, and modern-apple.

## 0.11.0 (2026-11-21)

- New `ChatWorkspace` kit: the chat floats over the content or pins beside it as a resizable column, without remounting.
- `MarkdownEditor` has a live-preview mode built on CodeMirror.
- `Badge` has a `ghost` variant, and badge icons follow the badge's text size.
- `SwapText` rolls a changing label. `ActionBar` gains a `Meta` part.
- New APIs: `TabsTab` `onClose` and `closeLabel`, `IconPicker` `iconColor`, `TextLink`, `Heading size="hero"`, `ChatComposerHeader`, `PageBody` `asideWidth`, `SidebarMenuButton` `iconTone`.
- Every item installs `docs/<id>.md` beside its source, and the package ships them at `dist/docs/<id>.md`.
- Quieter focus and selection: text fields, the composer, and the markdown editor use a subtle `--focus-rim` edge tint instead of an outline. Forced-colors mode keeps the system outline.
- Accessibility: `Select`, `Combobox`, and `Autocomplete` listboxes are named after their owner; modal `Dialog`, `AlertDialog`, and `Drawer` popups are `aria-modal`.
- Fixes: hover no longer restyles the whole page, pasted screenshots in `Dropzone` attach, the sidebar resize rail keeps up with the pointer, and long scroll lists no longer freeze.

**Breaking**

- `ChatComposer` defaults to `layout="auto"`: it rests on one line and opens on focus, a draft, or attachments. Pass `layout="stacked"` to keep it open.
- `--radius-popover`, `--radius-popup-item-fit`, and `--radius-composer` are computed from padding. Skins should stop setting them.
- A non-modal `Drawer` has no backdrop.

Releases before 0.11.0 are in the [git history](https://github.com/damien-schneider/control-ui/commits/main).
