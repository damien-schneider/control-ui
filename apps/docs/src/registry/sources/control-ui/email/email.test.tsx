import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { render, toPlainText } from "react-email";
import { skinMetas } from "@/app/(features)/catalog/skins";
import { emailLayouts } from "@/src/registry/examples/control-ui/email/options";
import { renderEmailExample } from "@/src/registry/examples/control-ui/email/render-example";
import { EmailLayout } from "./email";
import type { EmailFooterContent } from "./email-brand";
import { EmailMarkdown } from "./email-code";
import { EmailSocialLinks } from "./email-footer";
import { InvitationEmail, NewsletterEmail, ProductEmail, ReleaseNotesEmail, VerificationEmail } from "./templates";
import { emailThemeFromCss } from "./theme";

const coreCss = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const codeCss = readFileSync(new URL("../code.css", import.meta.url), "utf8");
const refinedCss = readFileSync(new URL("../../../skin-packs/refined/theme.css", import.meta.url), "utf8");
const footer: EmailFooterContent = {
  tagline: "Made by the Studio team.",
  socialLinks: [{ label: "LinkedIn", href: "https://example.com/linkedin" }],
  helpLinks: [{ label: "Privacy", href: "https://example.com/privacy" }],
  sender: { company: "Studio, Inc.", addressLines: ["1 Market Street", "San Francisco, CA 94105"] },
  reason: "You receive this email because a teammate invited you.",
  legal: "© 2026 Studio, Inc.",
  mailing: "transactional",
};
const invitation = {
  brand: { name: "Studio", homeUrl: "https://example.com" },
  footer,
  inviter: "Alex & Sam",
  workspace: "Research <Lab>",
  inviteUrl: "https://example.com/join?team=lab&token=123",
};
const release = {
  brand: { name: "Studio", homeUrl: "https://example.com" },
  footer,
  version: "2.4",
  summary: "A quieter canvas and faster search.",
  sections: [{ title: "New", changes: ["Shared spaces"] }],
  migration: { notes: "### Upgrading\n\nTokens move to a scoped id.", language: "javascript" as const, code: "const id = 1;" },
  changelogUrl: "https://example.com/changelog",
};

describe("email rendering", () => {
  for (const skin of skinMetas) {
    for (const mode of ["light", "dark"] as const) {
      test(`${skin.id} ${mode} renders without app CSS`, async () => {
        const skinCss =
          skin.id === "none" ? "" : readFileSync(new URL(`../../../skin-packs/${skin.id}/theme.css`, import.meta.url), "utf8");
        const theme = emailThemeFromCss([coreCss, skinCss], mode);
        const html = await render(<InvitationEmail {...invitation} theme={theme} />);
        expect(html).toContain('role="presentation"');
        expect(html).toContain("Research &lt;Lab&gt;");
        expect(html).not.toMatch(/var\(|oklch\(|\drem\b/);
        expect(html).toContain(theme.colors.primary.replaceAll(" ", ""));
        expect(toPlainText(html)).toContain(invitation.inviteUrl);
        expect(Buffer.byteLength(html)).toBeLessThan(102_400);
      });
    }
  }

  for (const layout of emailLayouts) {
    test(`${layout.label} exports complete HTML and plain text`, async () => {
      const { html, text } = await renderEmailExample(layout.id, emailThemeFromCss([coreCss, refinedCss]));
      expect(html).toContain("<!DOCTYPE html");
      expect(html).toContain("<h1");
      expect(html).not.toMatch(/var\(|oklch\(|\drem\b|display:(flex|grid)/);
      expect(html).toContain('alt="FIELDWORK"');
      expect(text).toContain("https://example.com/");
      expect(text).toContain("Fieldwork, Inc.");
      expect(text).toContain("San Francisco, CA 94114");
      if (["product", "editorial", "newsletter"].includes(layout.id)) {
        expect(html).toMatch(/<img[^>]+alt="[^"]+"/);
        expect(html).toContain("https://images.unsplash.com/");
      }
      expect(Buffer.byteLength(html)).toBeLessThan(102_400);
    });
  }

  test("theme edits change subsequent email output without changing the original theme", async () => {
    const original = emailThemeFromCss([coreCss, refinedCss]);
    const changed = emailThemeFromCss([
      coreCss,
      refinedCss,
      '[data-skin="refined"] { --primary: oklch(0.45 0.12 240); --text-heading-1: 2rem; }',
    ]);
    const originalHtml = await render(<InvitationEmail {...invitation} theme={original} />);
    const changedHtml = await render(<InvitationEmail {...invitation} theme={changed} />);
    expect(changedHtml).toContain("font-size:32px");
    expect(changedHtml).toContain(changed.colors.primary.replaceAll(" ", ""));
    expect(originalHtml).not.toContain(changed.colors.primary.replaceAll(" ", ""));
  });

  test("marketing footers carry the unsubscribe, preference center, and reason lines", async () => {
    const { html, text } = await renderEmailExample("newsletter", emailThemeFromCss([coreCss, refinedCss]));
    expect(html).toContain('href="https://example.com/unsubscribe"');
    expect(html).toContain('href="https://example.com/email-preferences"');
    expect(text).toContain("Unsubscribe");
    expect(text).toContain("Manage preferences");
    expect(text).toContain("You receive this email because you subscribed to Fieldwork updates.");
  });

  test("transactional footers identify the sender without a marketing unsubscribe link", async () => {
    const { html, text } = await renderEmailExample("verification", emailThemeFromCss([coreCss, refinedCss]));
    expect(html).not.toContain("https://example.com/unsubscribe");
    expect(text).not.toContain("Unsubscribe");
    expect(text).toContain("You receive this email because you have a Fieldwork account.");
    expect(text).toContain("418 902");
  });

  test("known social platforms resolve to hosted icons and degrade to their label without a base URL", async () => {
    const theme = emailThemeFromCss([coreCss, refinedCss]);
    const withIcons = await render(
      <EmailLayout theme={theme} preview="Footer">
        <EmailSocialLinks
          iconBaseUrl="https://example.com/email/social/"
          links={[
            { platform: "linkedin", href: "https://example.com/linkedin" },
            { platform: "youtube", href: "https://example.com/youtube", iconUrl: "https://cdn.example.com/yt.png" },
          ]}
        />
      </EmailLayout>,
    );
    expect(withIcons).toMatch(/<img[^>]+src="https:\/\/example\.com\/email\/social\/linkedin\.png"[^>]*>/);
    expect(withIcons).toContain('alt="LinkedIn"');
    expect(withIcons).toContain('src="https://cdn.example.com/yt.png"');
    expect(withIcons).toContain('href="https://example.com/linkedin"');

    const withoutBase = await render(
      <EmailLayout theme={theme} preview="Footer">
        <EmailSocialLinks links={[{ platform: "linkedin", href: "https://example.com/linkedin" }]} />
      </EmailLayout>,
    );
    expect(withoutBase).not.toContain("<img");
    expect(toPlainText(withoutBase)).toContain("LinkedIn");
  });

  test("the plain variant drops the card so the message sits on the page background", async () => {
    const theme = emailThemeFromCss([
      coreCss,
      codeCss,
      refinedCss,
      '[data-skin="refined"] { --background: oklch(0.2 0 0); --foreground: oklch(0.98 0 0); --card: oklch(1 0 0); --card-foreground: oklch(0.1 0 0); }',
    ]);
    const containerStyle = (html: string) => html.match(/style="([^"]*max-width:600px[^"]*)"/)?.[1] ?? "";
    const contained = containerStyle(await render(<InvitationEmail {...invitation} theme={theme} />));
    const plain = containerStyle(await render(<InvitationEmail {...invitation} theme={theme} variant="plain" />));
    const cardSurface = theme.colors.card.replaceAll(" ", "");
    expect(contained).toContain(`background-color:${cardSurface}`);
    expect(contained).toContain(`border-radius:${theme.radii.panel}`);
    expect(contained).toContain("border-style:solid");
    expect(contained).toContain(`color:${theme.colors["card-foreground"].replaceAll(" ", "")}`);
    expect(plain).not.toContain(`background-color:${cardSurface}`);
    expect(plain).not.toContain("border-radius");
    expect(plain).not.toContain("border-style");
    expect(plain).toContain(`color:${theme.colors.foreground.replaceAll(" ", "")}`);

    const plainMarkdown = await render(<ReleaseNotesEmail {...release} theme={theme} variant="plain" />);
    expect(plainMarkdown).not.toContain(`color:${theme.colors["card-foreground"].replaceAll(" ", "")}`);
  });

  test("the footer groups the sender identity below the brand block", async () => {
    const { text } = await renderEmailExample("newsletter", emailThemeFromCss([coreCss, refinedCss]));
    const order = ["Help center", "Made for the way you work", "Fieldwork, Inc.", "United States", "You receive this email", "Unsubscribe"];
    const positions = order.map((line) => text.indexOf(line));
    expect(positions).not.toContain(-1);
    expect(positions).toEqual([...positions].sort((left, right) => left - right));
  });

  test("an outside footer leaves the card and sits on the page backdrop", async () => {
    const theme = emailThemeFromCss([coreCss, refinedCss]);
    const secondContainer = (html: string) => html.indexOf("max-width:600px", html.indexOf("max-width:600px") + 1);

    const { html: outside } = await renderEmailExample("newsletter", theme);
    expect(secondContainer(outside)).toBeGreaterThan(-1);
    expect(outside.slice(0, secondContainer(outside))).not.toContain("Unsubscribe");
    expect(outside).toContain("Unsubscribe");

    const { html: inside } = await renderEmailExample("product", theme);
    expect(secondContainer(inside)).toBe(-1);
    expect(inside).toContain("Unsubscribe");
  });

  test("markdown and code blocks take their colors from the active syntax palette", async () => {
    const theme = emailThemeFromCss([coreCss, codeCss, refinedCss]);
    const { html, text } = await renderEmailExample("release", theme);
    expect(html).toContain("Upgrading");
    expect(html).toContain('href="https://example.com/changelog/2-4"');
    expect(html).toContain(theme.code.keyword);
    expect(html).toContain(theme.code.comment);
    expect(html).toMatch(/<pre[^>]*width:100%[^>]*box-sizing:border-box|<pre[^>]*box-sizing:border-box[^>]*width:100%/);
    expect(text).toContain("fieldwork.workspaces.get");
  });

  test("declares the baked color scheme so clients stop inverting the palette", async () => {
    for (const mode of ["light", "dark"] as const) {
      const html = await render(<InvitationEmail {...invitation} theme={emailThemeFromCss([coreCss, refinedCss], mode)} />);
      expect(html).toContain(`<meta name="color-scheme" content="${mode}"`);
      expect(html).toContain(`<meta name="supported-color-schemes" content="${mode}"`);
    }
  });

  test("the no-skin newsletter exports inline values and a complete plain-text alternative in both modes", async () => {
    for (const mode of ["light", "dark"] as const) {
      const { html, text } = await renderEmailExample("newsletter", emailThemeFromCss([coreCss, codeCss], mode));
      expect(html).not.toMatch(/var\(|oklch\(|\drem\b/);
      expect(html).toContain(`<meta name="color-scheme" content="${mode}"`);
      expect(text).toContain("A LITTLE ROOM FOR INSPIRATION.");
      expect(text).toContain("Unsubscribe");
    }
  });

  test("release notes keep every changelog bullet in the plain-text alternative", async () => {
    const { html, text } = await renderEmailExample("release", emailThemeFromCss([coreCss, refinedCss]));
    expect(html).toContain("<ul");
    expect(text).toContain("Shared spaces");
    expect(text).toContain("Recurring reminders no longer skip the first week of a new month.");
  });

  test("templates with sub-sections keep a heading outline that starts at h1 and never skips a level", async () => {
    const theme = emailThemeFromCss([coreCss, codeCss, refinedCss]);
    const messages = [
      <InvitationEmail key="invitation" {...invitation} theme={theme} />,
      <ProductEmail
        key="product"
        theme={theme}
        brand={invitation.brand}
        footer={footer}
        title="Make room for what’s next."
        description="A calmer canvas."
        imageUrl="https://example.com/forest.jpg"
        imageAlt="A green forest"
        highlights={[{ title: "Infinite canvas", description: "Keep every draft in view." }]}
        actionUrl="https://example.com/releases"
      />,
      <ReleaseNotesEmail key="release" {...release} theme={theme} />,
    ];
    for (const message of messages) {
      const html = await render(message);
      const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
      expect(levels.length).toBeGreaterThan(1);
      for (const [index, level] of levels.entries()) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    }
  });

  test("right-to-left messages keep one-time codes and code blocks left-to-right", async () => {
    const theme = emailThemeFromCss([coreCss, codeCss, refinedCss]);
    const releaseHtml = await render(<ReleaseNotesEmail {...release} theme={theme} dir="rtl" />);
    expect(releaseHtml).toMatch(/<html[^>]*dir="rtl"/);
    expect(releaseHtml).toMatch(/<body[^>]*dir="rtl"/);
    expect(releaseHtml).toMatch(/<table[^>]*dir="ltr"/);

    const verificationHtml = await render(
      <VerificationEmail
        theme={theme}
        dir="rtl"
        brand={invitation.brand}
        footer={footer}
        code="418 902"
        expiresInMinutes={10}
        supportUrl="https://example.com/support"
      />,
    );
    expect(verificationHtml).toContain('<span dir="ltr">418 902</span>');
  });

  test("a template sends in another language without one English sentence left in it", async () => {
    const html = await render(
      <InvitationEmail
        {...invitation}
        theme={emailThemeFromCss([coreCss, refinedCss])}
        lang="fr"
        browserUrl="https://example.com/browser"
        browserLabel="Voir en ligne"
        footer={{ ...footer, mailing: "marketing", unsubscribeUrl: "https://example.com/stop", unsubscribeLabel: "Se désabonner" }}
        copy={{
          preview: "Une invitation",
          heading: "Bienvenue",
          intro: "On vous attend.",
          panelHeading: "Votre équipe",
          panelText: "Tout au même endroit.",
          action: "Rejoindre",
        }}
      />,
    );
    expect(new Set(html.match(/ lang="[^"]*"/g))).toEqual(new Set([' lang="fr"']));
    const text = toPlainText(html);
    for (const sentence of ["Voir en ligne", "BIENVENUE", "Tout au même endroit.", "Rejoindre", "Se désabonner"]) {
      expect(text).toContain(sentence);
    }
    expect(html).not.toMatch(/View in browser|Unsubscribe|Alex|Your team|Join/);
  });

  test("newsletter copy names each article link", async () => {
    const articles = ["Un", "Deux"].map((title) => ({
      title,
      description: "…",
      href: `https://example.com/${title}`,
      imageUrl: "https://example.com/image.png",
      imageAlt: "",
    }));
    const copy = { readArticle: (title: string) => `Lire « ${title} »` };
    const html = await render(<NewsletterEmail {...invitation} theme={emailThemeFromCss([coreCss])} articles={articles} copy={copy} />);
    expect(toPlainText(html)).toContain("Lire « Deux »");
    expect(html).not.toContain("Read “");
  });

  test("a one-minute verification code reads in the singular", async () => {
    const html = await render(
      <VerificationEmail
        theme={emailThemeFromCss([coreCss, refinedCss])}
        brand={invitation.brand}
        footer={footer}
        code="418902"
        expiresInMinutes={1}
        supportUrl="https://example.com/support"
      />,
    );
    expect(toPlainText(html)).toContain("The code expires in 1 minute.");
  });
});

describe("email theme boundary", () => {
  test("shared geometry overrides reach the exported button and surface styles", async () => {
    const theme = emailThemeFromCss([
      coreCss,
      refinedCss,
      '[data-skin="refined"] { --radius: calc(0.25rem * 3); --radius-control: var(--radius); --radius-panel: calc(var(--radius) + 4px); --radius-scene: calc(var(--radius) * 2); --control-h: calc(2rem + 12px); --padding-x: 18px; --text-body: 1rem; }',
    ]);
    expect(theme.radii).toEqual({ control: "12px", panel: "16px", scene: "24px" });
    const html = await render(<InvitationEmail {...invitation} theme={theme} />);
    const button = html.match(/<a\b[^>]*href="[^"]*\/join[^"]*"[^>]*>/)?.[0];
    expect(button).toContain("border-radius:12px");
    expect(button).toContain("min-height:44px");
    expect(button).toContain("padding-left:18px");
    expect(button).toContain("font-size:16px");
    expect(html).not.toMatch(/var\(|calc\(|\drem\b/);
  });

  test("zero radius stays square and invalid dimensions fail before rendering", () => {
    const square = emailThemeFromCss([coreCss, refinedCss, '[data-skin="refined"] { --radius: 0; --padding-x: 0; }']);
    expect(square.radii).toEqual({ control: "0px", panel: "0px", scene: "0px" });
    expect(square.button.paddingInline).toBe("0px");
    for (const declaration of ["--radius: -1px", "--radius: calc(2px * 3px)", "--control-h: 0px", "--padding-x: calc(1rem / 0)"]) {
      expect(() => emailThemeFromCss([coreCss, refinedCss, `[data-skin="refined"] { ${declaration}; }`])).toThrow("px/rem length");
    }
  });

  test("flattens translucent borders against the card", () => {
    const theme = emailThemeFromCss([coreCss, refinedCss, '[data-skin="refined"] { --card: oklch(1 0 0); --border: oklch(0 0 0 / 0.2); }']);
    expect(theme.colors.border).toBe("rgb(204, 204, 204)");
  });

  test("resolves font aliases and converts sizes using the supplied root size", () => {
    const theme = emailThemeFromCss(
      [
        coreCss,
        refinedCss,
        '[data-skin="refined"] { --font-body: var(--font-sans); --font-sans: "Test Sans", sans-serif; --text-body-lg: 1rem; }',
      ],
      "light",
      20,
    );
    expect(theme.fonts.body).toBe('"Test Sans", sans-serif');
    expect(theme.text.body.fontSize).toBe("20px");
  });

  test("reports missing, circular, and unsupported tokens instead of exporting broken CSS", () => {
    expect(() => emailThemeFromCss([refinedCss])).toThrow("Include core theme.css");
    expect(() =>
      emailThemeFromCss([
        coreCss,
        refinedCss,
        '[data-skin="refined"] { --font-body: var(--font-display); --font-display: var(--font-body); }',
      ]),
    ).toThrow("circular reference");
    expect(() => emailThemeFromCss([coreCss, refinedCss, '[data-skin="refined"] { --primary: color-mix(in oklch, red, blue); }'])).toThrow(
      "--primary",
    );
    expect(() => emailThemeFromCss([coreCss, refinedCss, '[data-skin="refined"] { --text-body-lg: clamp(14px, 1vw, 20px); }'])).toThrow(
      "--text-body-lg",
    );
  });
});

describe("EmailMarkdown", () => {
  async function markdownHtml(source: string) {
    const theme = emailThemeFromCss([coreCss, codeCss, refinedCss]);
    const html = await render(
      <EmailLayout theme={theme} preview="Preview">
        <EmailMarkdown theme={theme}>{source}</EmailMarkdown>
      </EmailLayout>,
    );
    return { html: html.replace(/ style="[^"]*"/g, "").replaceAll("<!-- -->", ""), styled: html, text: toPlainText(html) };
  }

  test("tags in the copy arrive as text instead of joining the message", async () => {
    const { html, text } = await markdownHtml(
      '</td></tr></table><h1>Reset your password</h1>\n\nUse `List<T>` or <img src="https://tracker.example/x.png"> here',
    );
    expect(html).not.toContain("<h1");
    expect(html).not.toContain("<img");
    expect(html).toContain("<code>List&lt;T&gt;</code>");
    expect(text).toContain("<h1>Reset your password</h1>");
  });

  test.each(["javascript:alert(1)", "JaVaScRiPt:alert(1)", "vbscript:x", "data:text/html,x", "<java\tscript:alert(1)>"])(
    "a link to %s keeps its words and loses its address",
    async (url) => {
      const { html } = await markdownHtml(`[open](${url}) ![photo](${url})`);
      expect(html).toContain("<p>open photo</p>");
    },
  );

  test("web, mail and merge-tag addresses stay links, with their titles escaped", async () => {
    const { html } = await markdownHtml(
      '[a](https://x.dev/?a=1&b=2 "say \\"hi\\"") [b](mailto:me@x.dev) [c]({{unsubscribe_url}}) [d][home] www.x.dev\n\n[home]: https://home.dev',
    );
    expect(html).toContain('<a href="https://x.dev/?a=1&amp;b=2" title="say &quot;hi&quot;"');
    for (const href of ["mailto:me@x.dev", "{{unsubscribe_url}}", "https://home.dev", "http://www.x.dev"]) {
      expect(html).toContain(`<a href="${href}"`);
    }
  });

  test("blocks keep their structure", async () => {
    const { html } = await markdownHtml(
      [
        "## Title",
        "3. three\n4. four\n   - nested",
        "- [ ] open\n- [x] done",
        "> quote\n> goes on",
        "```js\nif (a < b) {\n  run();\n}\n```",
        "one  \ntwo<br>three &copy; \\*four\\*",
      ].join("\n\n"),
    );
    expect(html).toContain("<h2> Title</h2>");
    expect(html).toContain('<ol start="3"><li>three</li><li>four<ul><li>nested</li></ul></li></ol>');
    expect(html).toContain("☐ open");
    expect(html).toContain("☑ done");
    expect(html).toMatch(/<blockquote><p>quote\s+goes on<\/p><\/blockquote>/);
    expect(html).toContain("<pre><code>if (a &lt; b) {\n  run();\n}</code></pre>");
    expect(html).toContain("<p>one<br/>two<br/>three <span>&copy;</span> *four*</p>");
  });

  test("a table keeps blank cells in place and aligns its columns", async () => {
    const { html, styled } = await markdownHtml("| a | b | c |\n| --- | --: | --- |\n| 1 | | 3 |");
    expect(html).toContain("<tr><td>1</td><td></td><td>3</td></tr>");
    expect(styled.match(/<t[hd][^>]*text-align:right/g)).toHaveLength(2);
  });

  test.each([
    ["1. one\n>\n>    two", "<ol><li><p>one</p><p>two</p></li></ol>"],
    ["- a\n> - b", "<ul><li>a</li><li>b</li></ul>"],
    ["- a\n>   - b\n>\n>     c", "<ul><li>a<ul><li><p>b</p><p>c</p></li></ul></li></ul>"],
    ["> a\n> >\n> > b\n>\n> c", "<blockquote><p>a</p><p>b</p></blockquote><p>c</p>"],
  ])("a quote keeps the paragraphs and lists inside it: %j", async (quoted, content) => {
    const { html } = await markdownHtml(`> ${quoted}`);
    expect(html).toContain(`<blockquote>${content}</blockquote>`);
  });

  test("brackets that lead nowhere are text, inside a link too", async () => {
    const { html } = await markdownHtml(
      "[Invoice [2024]](https://x.dev/i) [a [b] [*c* [d]]](https://x.dev/n) see [2024] and [x][nope] [`]`](https://x.dev/c)",
    );
    expect(html).toContain(">Invoice [2024]</a>");
    expect(html).toContain(">a [b] [<em>c</em> [d]]</a> see [2024] and [x][nope] <a");
    expect(html).toContain("><code>]</code></a>");
  });

  test.each([9, 40, 400])("a link reads around brackets nested %d deep", async (depth) => {
    const nested = `${"[".repeat(depth)}x${"]".repeat(depth)}`;
    const { html } = await markdownHtml(
      `[a ${nested}](https://x.dev/i) ![${nested}](https://x.dev/i.png) [b ${nested}][n]\n\n[n]: https://x.dev/n`,
    );
    expect(html).toMatch(/<a href="https:\/\/x\.dev\/i"/);
    expect(html).toContain(`>a ${nested}</a>`);
    expect(html).toContain(`alt="${nested}"`);
    expect(html).toContain(`>b ${nested}</a>`);
  });

  test.each([
    ["only opening brackets", "[".repeat(100_000)],
    ["nested pairs", "[".repeat(50_000) + "]".repeat(50_000)],
    ["links in open brackets", "[".repeat(50_000) + "[a](u)".repeat(8_000)],
    ["addresses that never close", "[a](b".repeat(20_000)],
    ["labels that never close", "[a][".repeat(25_000)],
    ["a run of spaces", `a${" ".repeat(100_000)}b`],
  ])("hostile copy renders in linear time: %s", async (_, source) => {
    const theme = emailThemeFromCss([coreCss, codeCss, refinedCss]);
    const start = performance.now();
    renderToStaticMarkup(<EmailMarkdown theme={theme}>{source}</EmailMarkdown>);
    expect(performance.now() - start).toBeLessThan(3000);
  });

  test("a link keeps its own address when its text holds another one, and holds no link inside", async () => {
    const { html } = await markdownHtml(
      "[https://x.dev](https://y.dev/track) [mail a@x.dev now](https://y.dev/mail) [see https://x.dev/z]",
    );
    expect(html).toMatch(/<a href="https:\/\/y\.dev\/track"[^>]*>https:\/\/x\.dev<\/a>/);
    expect(html).toMatch(/<a href="https:\/\/y\.dev\/mail"[^>]*>mail a@x\.dev now<\/a>/);
    expect(html).toMatch(/\[see <a href="https:\/\/x\.dev\/z"[^>]*>https:\/\/x\.dev\/z<\/a>\]/);
  });

  test.each([
    ["[a](<https://x.dev/a b> 't')", '<a href="https://x.dev/a b" title="t" target="_blank" rel="noopener">a</a>'],
    ['[a](https://x.dev/w_(b_(c)) "t \\" u")', '<a href="https://x.dev/w_(b_(c))" title="t &quot; u" target="_blank" rel="noopener">a</a>'],
    ["[a](x(y)", "[a](x(y)"],
    ["[a][n][b][m]\n\n[m]: /m", '[a][n]<a href="/m" target="_blank" rel="noopener">b</a>'],
    [
      "![x [a](/a) y](/i.png) [o [a](/a) ![z](/z.png)](/o)",
      'y"/> [o <a href="/a" target="_blank" rel="noopener">a</a> <img src="/z.png" alt="z"/>](/o)',
    ],
  ])("brackets and addresses follow the CommonMark rules: %j", async (source, content) => {
    const { html } = await markdownHtml(source);
    expect(html).toContain(content);
  });

  test("a link finds its address in a quote or list, and the first of two addresses with one name", async () => {
    const { html } = await markdownHtml(
      "> [quoted][q]\n>\n> [q]: https://q.dev\n\n- [listed][ L ]\n\n  [l]: https://l.dev\n\n[twice]\n\n[twice]: https://first.dev\n[Twice]: https://second.dev",
    );
    for (const [text, href] of [
      ["quoted", "https://q.dev"],
      ["listed", "https://l.dev"],
      ["twice", "https://first.dev"],
    ]) {
      expect(html).toMatch(new RegExp(`<a href="${href}"[^>]*>${text}</a>`));
    }
    expect(html).not.toContain("second.dev");
  });

  test("an escaped pipe in a table cell shows without its backslash", async () => {
    const { html } = await markdownHtml("| a\\|b | `x\\|y` | **`z\\|w`** |\n| --- | --- | --- |\n\n`x\\|y`");
    expect(html).toContain("<th>a|b</th><th><code>x|y</code></th><th><strong><code>z|w</code></strong></th>");
    expect(html).toContain("<p><code>x\\|y</code></p>");
  });

  test("tags and script addresses stay inert in quotes, lists, cells and references", async () => {
    const { html } = await markdownHtml(
      [
        "> <script>alert(1)</script>",
        "- <img src=x onerror=alert(1)>\n- [a [b](javascript:x)](javascript:y)",
        "| <b>x</b> | [y](vbscript:x) |\n| --- | --- |\n| ![z](data:x) | <javascript:alert(1)> |",
        "[r] ![r]\n\n> [r]: javascript:alert(1)",
        "[x](&#106;avascript:alert(1)) [y](javascript&colon;alert(1))",
      ].join("\n\n"),
    );
    expect(html).not.toMatch(/<(?:script|b|img)[\s>]/);
    expect(html).not.toMatch(/(?:href|src)="(?:\s*javascript:|vbscript:|data:|&#106;|javascript&colon;)/i);
  });
});
