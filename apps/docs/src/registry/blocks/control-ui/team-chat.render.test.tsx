import { describe, expect, test } from "bun:test";
import type { ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { TeamChatBlock } from "./team-chat";

function renderTeamChat(props: Partial<ComponentProps<typeof TeamChatBlock>>) {
  return renderToString(
    <TeamChatBlock sidebar={<nav>Channels</nav>} {...props}>
      Conversation
    </TeamChatBlock>,
  );
}

describe("TeamChatBlock", () => {
  test("keeps the conversation visible when a conditional thread is false", () => {
    expect(renderTeamChat({ thread: false })).not.toContain("<aside");
    expect(renderTeamChat({ thread: <p>Replies</p> })).toContain('<aside aria-label="Thread"');
  });

  test("bounds the viewport layout so the panes scroll instead of the page", () => {
    const wrapperClass = (html: string) =>
      html.match(/data-slot="wrapper"[^>]*class="([^"]*)"|class="([^"]*)"[^>]*data-slot="wrapper"/)?.[0];

    expect(wrapperClass(renderTeamChat({}))).toContain("h-svh");
    expect(wrapperClass(renderTeamChat({ layout: "contained" }))).not.toContain("h-svh");
  });
});
