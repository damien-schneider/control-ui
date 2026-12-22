import type { SyntaxNode } from "@lezer/common";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { CodeBlock, CodeInline, type CodeInlineProps, type PrismLanguage, type Theme as PrismTheme, Section } from "react-email";
import { type EmailDirection, type EmailSides, type EmailVariant, emailSides, surfaceColors } from "./email";
import { type LinkDestination, parseMarkdown, unescapedMarkdown } from "./markdown-links";
import type { EmailTheme } from "./theme";

export function EmailInlineCode({ className = "", ...props }: CodeInlineProps) {
  return <CodeInline dir="ltr" {...props} className={`rounded-control bg-muted px-1 font-mono text-card-foreground ${className}`} />;
}

function prismTheme(theme: EmailTheme): PrismTheme {
  const { code } = theme;
  return {
    base: {
      margin: "0",
      padding: "16px",
      // the block is 100% wide, so content-box padding would push it out of the card
      boxSizing: "border-box",
      background: theme.colors.muted,
      color: code.foreground,
      borderRadius: theme.radii.panel,
      fontFamily: theme.fonts.mono,
      fontSize: theme.text.caption.fontSize,
      lineHeight: "1.6",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
    },
    comment: { color: code.comment },
    prolog: { color: code.comment },
    doctype: { color: code.comment },
    cdata: { color: code.comment },
    punctuation: { color: code.punctuation },
    operator: { color: code.punctuation },
    keyword: { color: code.keyword },
    atrule: { color: code.keyword },
    "attr-value": { color: code.string },
    string: { color: code.string },
    char: { color: code.string },
    inserted: { color: code.string },
    regex: { color: code.string },
    "attr-name": { color: code.parameter },
    property: { color: code.parameter },
    variable: { color: code.parameter },
    function: { color: code.function },
    "class-name": { color: code.function },
    tag: { color: code.function },
    boolean: { color: code.constant },
    number: { color: code.constant },
    constant: { color: code.constant },
    symbol: { color: code.constant },
    deleted: { color: code.constant },
    builtin: { color: code.constant },
  };
}

export function EmailCodeBlock({
  theme,
  code,
  language,
  lineNumbers = false,
  className = "",
}: {
  theme: EmailTheme;
  code: string;
  language: PrismLanguage;
  lineNumbers?: boolean;
  className?: string;
}) {
  return (
    <Section dir="ltr" className={`mb-6 ${className}`}>
      <CodeBlock code={code} language={language} lineNumbers={lineNumbers} fontFamily={theme.fonts.mono} theme={prismTheme(theme)} />
    </Section>
  );
}

function markdownStyles(theme: EmailTheme, variant: EmailVariant, sides: EmailSides) {
  const colors = surfaceColors(theme, variant);
  const body: CSSProperties = {
    margin: "0 0 16px",
    fontFamily: theme.fonts.body,
    fontSize: theme.text.body.fontSize,
    lineHeight: theme.text.body.lineHeight,
    color: colors["card-foreground"],
    overflowWrap: "break-word",
  };
  function headingStyle(size: "heading-1" | "heading-2" | "heading-3" | "heading-4"): CSSProperties {
    const style = theme.text[size];
    return {
      margin: "0 0 16px",
      fontFamily: theme.fonts.display,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      fontWeight: style.fontWeight,
      letterSpacing: style.letterSpacing,
      color: colors["card-foreground"],
    };
  }
  const monospace: CSSProperties = {
    fontFamily: theme.fonts.mono,
    fontSize: theme.text.caption.fontSize,
    background: theme.colors.muted,
    color: theme.code.foreground,
    borderRadius: theme.radii.control,
  };
  const startInset = (length: string): CSSProperties => (sides.start === "left" ? { paddingLeft: length } : { paddingRight: length });
  const startRule = `3px solid ${theme.colors.border}`;
  return {
    p: body,
    li: { ...body, margin: "0 0 4px" },
    ul: { ...body, ...startInset("20px") },
    ol: { ...body, ...startInset("20px") },
    h1: headingStyle("heading-1"),
    h2: headingStyle("heading-2"),
    h3: headingStyle("heading-3"),
    h4: headingStyle("heading-4"),
    h5: headingStyle("heading-4"),
    h6: headingStyle("heading-4"),
    bold: { fontWeight: 600 },
    italic: { fontStyle: "italic" },
    link: { color: colors["primary-text"], textDecoration: "underline" },
    codeInline: { ...monospace, padding: "2px 4px", direction: "ltr", unicodeBidi: "isolate" },
    codeBlock: {
      ...monospace,
      display: "block",
      padding: "16px",
      borderRadius: theme.radii.panel,
      whiteSpace: "pre-wrap",
      direction: "ltr",
      textAlign: "left",
    },
    blockQuote: {
      ...body,
      ...(sides.start === "left" ? { borderLeft: startRule } : { borderRight: startRule }),
      ...startInset("16px"),
      color: colors["muted-foreground"],
    },
    hr: { border: "none", borderTop: `1px solid ${theme.colors.border}`, margin: "24px 0" },
    image: { maxWidth: "100%", borderRadius: theme.radii.scene },
    table: { width: "100%", borderCollapse: "collapse", marginBottom: "16px" },
    th: { ...body, margin: "0", textAlign: sides.start, padding: "8px 0", borderBottom: `1px solid ${theme.colors.border}` },
    td: { ...body, margin: "0", padding: "8px 0", borderBottom: `1px solid ${theme.colors.border}` },
  } satisfies Record<string, CSSProperties>;
}

type MarkdownStyles = ReturnType<typeof markdownStyles>;
type RenderNode = (node: SyntaxNode) => ReactNode;

const headingTags = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
const mailSafeSchemes = ["http", "https", "mailto", "tel", "sms", "cid"];
const blankLine = /\n[\s>]*\n/;

/** A URL without a scheme passes: delivery providers put merge tags such as `{{unsubscribe_url}}` there. */
function isMailSafe(url: string) {
  const scheme = /^([a-z][a-z\d+.-]*):/i.exec(url.replace(/[\s\p{Cc}]/gu, ""))?.[1];
  return scheme === undefined || mailSafeSchemes.includes(scheme.toLowerCase());
}

function childrenOf(node: SyntaxNode) {
  const children: SyntaxNode[] = [];
  for (let child = node.firstChild; child; child = child.nextSibling) children.push(child);
  return children;
}

function columnAlignments(delimiter: string) {
  return (delimiter.match(/:?-+:?/g) ?? []).map((marker) => {
    if (!marker.endsWith(":")) return marker.startsWith(":") ? "left" : undefined;
    return marker.startsWith(":") ? "center" : "right";
  });
}

function isInside(node: SyntaxNode, name: string) {
  let ancestor = node.parent;
  while (ancestor && ancestor.name !== name) ancestor = ancestor.parent;
  return ancestor !== null;
}

/** Code and bare URLs take their text as written, except that a table cell needs a backslash before a pipe. */
const verbatim = (node: SyntaxNode, text: string) => (isInside(node, "TableCell") ? text.replaceAll("\\|", "|") : text);

/** Builds elements instead of an HTML string, so tags and script URLs inside the copy arrive as text rather than as part of the message. */
function markdownElements(source: string, styles: MarkdownStyles) {
  const { topNode, destinationOf } = parseMarkdown(source);
  const textOf = (node: SyntaxNode) => source.slice(node.from, node.to);

  function inline(node: SyntaxNode, from = node.from, to = node.to) {
    const parts: ReactNode[] = [];
    let at = from;
    for (const child of childrenOf(node)) {
      if (child.from < at || child.to > to) continue;
      parts.push(source.slice(at, child.from), render(child));
      at = child.to;
    }
    return [...parts, source.slice(at, to)];
  }

  const separated = (nodes: SyntaxNode[]) =>
    nodes.some((node, index) => index > 0 && blankLine.test(source.slice(nodes[index - 1].to, node.from)));

  function link(node: SyntaxNode) {
    const [open, close] = node.getChildren("LinkMark");
    const destination = destinationOf(node);
    if (!(open && close && destination)) return textOf(node);
    const content = inline(node, open.to, close.from);
    if (!isMailSafe(destination.url)) return <Fragment key={node.from}>{content}</Fragment>;
    return anchor(node, destination, content);
  }

  function anchor(node: SyntaxNode, { url, title }: LinkDestination, content: ReactNode) {
    return (
      <a key={node.from} href={url} title={title} target="_blank" rel="noopener" style={styles.link}>
        {content}
      </a>
    );
  }

  function image(node: SyntaxNode) {
    const [open, close] = node.getChildren("LinkMark");
    const destination = destinationOf(node);
    if (!(open && close && destination)) return textOf(node);
    const alt = unescapedMarkdown(source.slice(open.to, close.from));
    if (!isMailSafe(destination.url)) return alt;
    return <img key={node.from} src={destination.url} alt={alt} title={destination.title} style={styles.image} />;
  }

  function bareLink(node: SyntaxNode) {
    const text = verbatim(node, textOf(node));
    const isAddress = !/^(www\.|[a-z][a-z\d+.-]*:)/i.test(text);
    const url = isAddress ? `mailto:${text}` : text.replace(/^www\./i, "http://$&");
    return isMailSafe(url) && !isInside(node, "Link") ? anchor(node, { url }, text) : text;
  }

  function codeSpan(node: SyntaxNode) {
    const [open, close] = node.getChildren("CodeMark");
    const code = open && close ? verbatim(node, source.slice(open.to, close.from)).replaceAll("\n", " ") : "";
    return (
      <code key={node.from} style={styles.codeInline}>
        {/^ .*\S.* $/.test(code) ? code.slice(1, -1) : code}
      </code>
    );
  }

  const codeBlock: RenderNode = (node) => (
    <pre key={node.from} style={styles.codeBlock}>
      <code>{node.getChildren("CodeText").map(textOf).join("")}</code>
    </pre>
  );

  const lineBreak: RenderNode = (node) => <br key={node.from} />;

  const paragraph: RenderNode = (node) => (
    <p key={node.from} style={styles.p}>
      {inline(node)}
    </p>
  );

  function list(node: SyntaxNode) {
    const items = node.getChildren("ListItem");
    const loose = separated(items) || items.some((item) => separated(childrenOf(item).filter((child) => !child.name.endsWith("Mark"))));
    const content = items.map((item) => (
      <li key={item.from} style={styles.li}>
        {childrenOf(item).map((child) =>
          loose || !["Paragraph", "Task"].includes(child.name) ? render(child) : <Fragment key={child.from}>{inline(child)}</Fragment>,
        )}
      </li>
    ));
    if (node.name === "BulletList") {
      return (
        <ul key={node.from} style={styles.ul}>
          {content}
        </ul>
      );
    }
    const start = Number.parseInt(source.slice(node.from), 10);
    return (
      <ol key={node.from} start={start === 1 ? undefined : start} style={styles.ol}>
        {content}
      </ol>
    );
  }

  /** The parser leaves a blank cell out, so a pipe straight after another one stands for it. */
  function cellsOf(row: SyntaxNode) {
    const parts = childrenOf(row);
    return parts.flatMap((part, index) => {
      if (part.name === "TableCell") return [inline(part)];
      return parts[index - 1]?.name === "TableDelimiter" ? [[]] : [];
    });
  }

  function table(node: SyntaxNode) {
    const header = node.getChild("TableHeader");
    const delimiter = node.getChild("TableDelimiter");
    if (!(header && delimiter)) return textOf(node);
    const alignments = columnAlignments(textOf(delimiter));
    const align = (index: number, fallback?: CSSProperties["textAlign"]) => ({ textAlign: alignments[index] ?? fallback });
    return (
      <table key={node.from} style={styles.table}>
        <thead>
          <tr>
            {alignments.map((_, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: columns are positional.
              <th key={index} style={{ ...styles.th, ...align(index, styles.th.textAlign) }}>
                {cellsOf(header)[index]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {node.getChildren("TableRow").map((row) => (
            <tr key={row.from}>
              {alignments.map((_, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: columns are positional.
                <td key={index} style={{ ...styles.td, ...align(index) }}>
                  {cellsOf(row)[index]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  const hidden: RenderNode = () => null;
  const renderers = new Map<string, RenderNode>([
    ["Paragraph", paragraph],
    ["HTMLBlock", paragraph],
    ["Task", paragraph],
    ["TaskMarker", (node) => (textOf(node) === "[ ]" ? "☐" : "☑")],
    ["BulletList", list],
    ["OrderedList", list],
    ["Table", table],
    ["FencedCode", codeBlock],
    ["CodeBlock", codeBlock],
    [
      "Blockquote",
      (node) => (
        <blockquote key={node.from} style={styles.blockQuote}>
          {childrenOf(node).map(render)}
        </blockquote>
      ),
    ],
    ["HorizontalRule", (node) => <hr key={node.from} style={styles.hr} />],
    [
      "Emphasis",
      (node) => (
        <em key={node.from} style={styles.italic}>
          {inline(node)}
        </em>
      ),
    ],
    [
      "StrongEmphasis",
      (node) => (
        <strong key={node.from} style={styles.bold}>
          {inline(node)}
        </strong>
      ),
    ],
    ["Strikethrough", (node) => <del key={node.from}>{inline(node)}</del>],
    ["InlineCode", codeSpan],
    ["Link", link],
    ["Image", image],
    ["URL", bareLink],
    ["Autolink", (node) => inline(node)],
    ["HardBreak", lineBreak],
    ["HTMLTag", (node) => (/^<br\s*\/?>$/i.test(textOf(node)) ? lineBreak(node) : textOf(node))],
    ["Escape", (node) => source.slice(node.from + 1, node.to)],
    // biome-ignore lint/security/noDangerouslySetInnerHtml: the parser matches nothing but one character reference here.
    ["Entity", (node) => <span key={node.from} dangerouslySetInnerHTML={{ __html: textOf(node) }} />],
    ["LinkReference", hidden],
    ["Comment", hidden],
    ["CommentBlock", hidden],
  ]);

  function render(node: SyntaxNode): ReactNode {
    const heading = /^(?:ATX|Setext)Heading([1-6])$/.exec(node.name);
    const Heading = heading && headingTags[Number(heading[1]) - 1];
    if (Heading) {
      return (
        <Heading key={node.from} style={styles[Heading]}>
          {inline(node)}
        </Heading>
      );
    }
    if (node.name.endsWith("Mark")) return null;
    const draw = renderers.get(node.name);
    return draw ? draw(node) : textOf(node);
  }

  return childrenOf(topNode).map(render);
}

/** Raw HTML in the copy shows as text; use React Email's `Markdown` for trusted copy that needs it rendered. */
export function EmailMarkdown({
  theme,
  variant = "contained",
  dir,
  children,
}: {
  theme: EmailTheme;
  variant?: EmailVariant;
  dir?: EmailDirection;
  children: string;
}) {
  return <div>{markdownElements(children, markdownStyles(theme, variant, emailSides(dir)))}</div>;
}
