import { ChatMessage } from "@ctrl-ui/react/chat-message";
import { EmailLayout } from "@ctrl-ui/react/email/email";
import { emailThemeFromCss } from "@ctrl-ui/react/email/theme";
import { buttonKnobs } from "@ctrl-ui/react/knob-contracts/button-knobs";
import type { ControlUiSkin } from "@ctrl-ui/react/skin";
import { SkinProvider } from "@ctrl-ui/react/skin-provider";
import { skin as refined } from "@ctrl-ui/react/skins/refined";
import { Button, ButtonLink } from "@ctrl-ui/react/ui/button";
import { Combobox, ComboboxContent, ComboboxItem, ComboboxList } from "@ctrl-ui/react/ui/combobox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@ctrl-ui/react/ui/dropdown-menu";
import { SidebarGroupContent, SidebarMenuAction } from "@ctrl-ui/react/ui/sidebar";

export const smoke = [Button, ButtonLink, ChatMessage, buttonKnobs, EmailLayout, emailThemeFromCss];

const acme: ControlUiSkin = { ...refined, id: "acme", motion: "reduced", adornments: { dialog: { titlebar: <b>Acme</b> } } };

// @ts-expect-error a misspelled skin key has to fail the build
export const misspelledSkin: ControlUiSkin = { id: "acme", colourScheme: "dark" };

export function ThemedActions() {
  return (
    <SkinProvider skin={acme}>
      <Button style={{ "--cui-button-radius": "4px" }}>Save</Button>
      {/* @ts-expect-error a knob the button never registered has to fail the build */}
      <Button style={{ "--cui-button-corner": "4px" }}>Save</Button>
    </SkinProvider>
  );
}

export function ComposedMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Workspace</DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="end" sideOffset={8} alignOffset={2}>
        <DropdownMenuGroup>
          <DropdownMenuItem render={<a href="/settings" />} nativeButton={false}>
            Settings<DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem checked onCheckedChange={(checked) => checked}>
            Notifications
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value="team" onValueChange={(value) => value}>
            <DropdownMenuRadioItem value="team">Team</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent side="left">
              <DropdownMenuItem>Copy link</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function RepositorySearch() {
  return (
    <Combobox
      items={[{ name: "Control UI", slug: "ctrl-ui" }]}
      filter={(repository, query) => repository.slug.includes(query)}
      itemToStringLabel={(repository) => repository.name}
      onValueChange={(repository) => repository?.slug}
    >
      <ComboboxContent>
        <ComboboxList<{ name: string; slug: string }>>
          {(repository) => (
            <ComboboxItem value={repository} key={repository.slug}>
              {repository.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export function SidebarActions() {
  return (
    <SidebarGroupContent>
      <SidebarMenuAction showOnHover render={<a href="/settings" />}>
        Settings
      </SidebarMenuAction>
    </SidebarGroupContent>
  );
}

export function MultipleRepositorySearch() {
  return (
    <Combobox
      multiple
      items={[{ name: "Control UI", slug: "ctrl-ui" }]}
      onValueChange={(repositories) => repositories.map((repository) => repository.slug)}
      itemToStringLabel={(repository) => repository.name}
    >
      <ComboboxContent initialFocus={false} finalFocus={false}>
        <ComboboxList<{ name: string; slug: string }>>
          {(repository) => (
            <ComboboxItem value={repository} key={repository.slug}>
              {repository.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
