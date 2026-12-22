import type { ReactNode } from "react";
import { Column, Img, type PrismLanguage, Row } from "react-email";
import {
  EmailBulletList,
  EmailButton,
  EmailCaption,
  EmailColumns,
  EmailDetailRow,
  EmailDivider,
  EmailHeading,
  EmailLayout,
  type EmailLayoutProps,
  EmailLink,
  EmailOneTimeCode,
  EmailPanel,
  EmailSection,
  EmailText,
} from "./email";
import { EmailBrandFooter, EmailBrandHeader, type EmailBrandHeaderProps, type EmailFooterContent } from "./email-brand";
import { EmailCodeBlock, EmailInlineCode, EmailMarkdown } from "./email-code";

type EmailMessageProps = Pick<EmailLayoutProps, "theme" | "variant" | "head" | "lang" | "dir"> &
  Pick<EmailBrandHeaderProps, "brand"> & { footer: EmailFooterContent };
type EmailBrandProps = EmailMessageProps & Pick<EmailBrandHeaderProps, "browserUrl" | "browserLabel">;

type EmailCopyProps<Copy> = {
  /** Replaces the template's own sentences, to translate or reword them. */
  copy?: Partial<Copy>;
};

function EmailBrandLayout({
  brand,
  browserUrl,
  browserLabel,
  headerAlign,
  footer,
  children,
  ...layout
}: EmailBrandProps & Pick<EmailLayoutProps, "preview" | "children"> & { headerAlign?: EmailBrandHeaderProps["align"] }) {
  const { theme, dir } = layout;
  return (
    <EmailLayout {...layout} footer={<EmailBrandFooter footer={footer} dir={dir} />} footerPlacement={footer.placement}>
      <EmailBrandHeader
        dir={dir}
        brand={brand}
        browserUrl={browserUrl}
        browserLabel={browserLabel}
        colorScheme={theme.colorScheme}
        align={headerAlign}
      />
      {children}
    </EmailLayout>
  );
}

export type EmailHighlight = { title: string; description: string };

export type InvitationEmailCopy = {
  preview: string;
  heading: ReactNode;
  intro: ReactNode;
  panelHeading: ReactNode;
  panelText: ReactNode;
  action: ReactNode;
};

export function InvitationEmail({
  inviter,
  workspace,
  inviteUrl,
  copy,
  ...message
}: EmailBrandProps & {
  inviter: string;
  workspace: string;
  inviteUrl: string;
} & EmailCopyProps<InvitationEmailCopy>) {
  const text: InvitationEmailCopy = {
    preview: `${inviter} invited you to ${workspace}`,
    heading: "A place for your next idea.",
    intro: (
      <>
        {inviter} invited you to join <strong>{workspace}</strong>. Bring your work, share a little inspiration, and make something
        together.
      </>
    ),
    panelHeading: "Your team is waiting",
    panelText: "Projects, conversations, and the details that move work forward. All in one shared space.",
    action: `Join ${workspace}`,
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview}>
      <EmailHeading>{text.heading}</EmailHeading>
      <EmailText>{text.intro}</EmailText>
      <EmailPanel>
        <EmailHeading as="h2" size="heading-3">
          {text.panelHeading}
        </EmailHeading>
        <EmailText className="mb-0">{text.panelText}</EmailText>
      </EmailPanel>
      <EmailButton href={inviteUrl} width="full">
        {text.action}
      </EmailButton>
    </EmailBrandLayout>
  );
}

export type ProductEmailCopy = {
  preview: string;
  eyebrow: ReactNode;
  action: ReactNode;
};

export function ProductEmail({
  title,
  description,
  imageUrl,
  imageAlt,
  highlights = [],
  actionUrl,
  copy,
  ...message
}: EmailBrandProps & {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  highlights?: EmailHighlight[];
  actionUrl: string;
} & EmailCopyProps<ProductEmailCopy>) {
  const text: ProductEmailCopy = {
    preview: title,
    eyebrow: "Announcement",
    action: "Explore what’s new",
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview} headerAlign="center">
      <EmailCaption eyebrow align="center" className="mb-6">
        {text.eyebrow}
      </EmailCaption>
      <Img src={imageUrl} alt={imageAlt} width="552" className="mb-6 block h-auto w-full rounded-scene" />
      <EmailHeading size="display" align="center">
        {title}
      </EmailHeading>
      <EmailText align="center">{description}</EmailText>
      <EmailColumns dir={message.dir}>
        {highlights.map((highlight) => (
          <EmailSection key={highlight.title} align="center">
            <EmailHeading as="h2" size="heading-4" align="center" className="mb-1">
              {highlight.title}
            </EmailHeading>
            <EmailCaption align="center" className="mb-0">
              {highlight.description}
            </EmailCaption>
          </EmailSection>
        ))}
      </EmailColumns>
      <EmailSection align="center">
        <EmailButton href={actionUrl}>{text.action}</EmailButton>
      </EmailSection>
    </EmailBrandLayout>
  );
}

export type EditorialEmailCopy = {
  preview: string;
  eyebrow: ReactNode;
  heading: ReactNode;
  action: ReactNode;
};

export function EditorialEmail({
  title,
  description,
  imageUrl,
  imageAlt,
  articleUrl,
  copy,
  ...message
}: EmailBrandProps & {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  articleUrl: string;
} & EmailCopyProps<EditorialEmailCopy>) {
  const text: EditorialEmailCopy = {
    preview: title,
    eyebrow: "In good company",
    heading: "Fresh perspectives.",
    action: `Read “${title}”`,
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview}>
      <EmailCaption eyebrow className="mb-6">
        {text.eyebrow}
      </EmailCaption>
      <EmailHeading size="heading-2">{text.heading}</EmailHeading>
      <EmailColumns dir={message.dir} widths={["36%", "64%"]}>
        <Img src={imageUrl} alt={imageAlt} width="198" className="block h-auto w-full rounded-scene" />
        <EmailSection>
          <EmailHeading as="h2" size="heading-3">
            {title}
          </EmailHeading>
          <EmailText>{description}</EmailText>
          <EmailLink href={articleUrl}>{text.action}</EmailLink>
        </EmailSection>
      </EmailColumns>
    </EmailBrandLayout>
  );
}

export type EmailArticle = { title: string; description: string; href: string; imageUrl: string; imageAlt: string };

export type NewsletterEmailCopy = {
  preview: string;
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
  readArticle: (title: string) => ReactNode;
};

export function NewsletterEmail({
  articles,
  copy,
  ...message
}: EmailBrandProps & {
  articles: EmailArticle[];
} & EmailCopyProps<NewsletterEmailCopy>) {
  const text: NewsletterEmailCopy = {
    preview: "A few things worth making time for.",
    eyebrow: "The weekly edit",
    heading: "A little room for inspiration.",
    intro: "A few things worth making time for. Stories, spaces, and ideas from our community.",
    readArticle: (title) => `Read “${title}”`,
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview} headerAlign="center">
      <EmailCaption eyebrow align="center" className="mb-6">
        {text.eyebrow}
      </EmailCaption>
      <EmailHeading align="center">{text.heading}</EmailHeading>
      <EmailText align="center" tone="muted" className="mb-8">
        {text.intro}
      </EmailText>
      {articles.map((article) => (
        <EmailSection key={article.href} className="mb-6">
          <Img src={article.imageUrl} alt={article.imageAlt} width="552" className="mb-4 block h-auto w-full rounded-scene" />
          <EmailHeading as="h2">{article.title}</EmailHeading>
          <EmailText>{article.description}</EmailText>
          <EmailLink href={article.href}>{text.readArticle(article.title)}</EmailLink>
        </EmailSection>
      ))}
    </EmailBrandLayout>
  );
}

export type SummaryEmailCopy = {
  preview: string;
  heading: ReactNode;
  intro: ReactNode;
  action: ReactNode;
};

export function SummaryEmail({
  period,
  metrics,
  details,
  dashboardUrl,
  copy,
  ...message
}: EmailBrandProps & {
  period: string;
  metrics: { label: string; value: string }[];
  details: { label: string; value: string }[];
  dashboardUrl: string;
} & EmailCopyProps<SummaryEmailCopy>) {
  const text: SummaryEmailCopy = {
    preview: `Your team’s progress · ${period}`,
    heading: "Good work adds up.",
    intro: "Here’s what your team moved forward this week.",
    action: "View your workspace",
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview}>
      <EmailCaption className="mb-6">{period}</EmailCaption>
      <EmailHeading size="heading-2">{text.heading}</EmailHeading>
      <EmailText>{text.intro}</EmailText>
      {metrics.length > 0 ? (
        <EmailPanel className="p-4">
          <Row className="table-fixed">
            {metrics.map((metric) => (
              <Column key={metric.label} className="px-2 align-top">
                <EmailText align="center" className="mb-1 text-heading-2 font-semibold">
                  {metric.value}
                </EmailText>
                <EmailCaption align="center" className="mb-0">
                  {metric.label}
                </EmailCaption>
              </Column>
            ))}
          </Row>
        </EmailPanel>
      ) : null}
      {details.map((detail) => (
        <EmailDetailRow dir={message.dir} key={detail.label} label={detail.label} value={detail.value} />
      ))}
      <EmailButton href={dashboardUrl} className="mt-4">
        {text.action}
      </EmailButton>
    </EmailBrandLayout>
  );
}

export type VerificationEmailCopy = {
  preview: string;
  heading: ReactNode;
  intro: ReactNode;
  expiry: ReactNode;
  support: ReactNode;
};

export function VerificationEmail({
  code,
  expiresInMinutes,
  supportUrl,
  copy,
  ...message
}: EmailMessageProps & {
  code: string;
  expiresInMinutes: number;
  supportUrl: string;
} & EmailCopyProps<VerificationEmailCopy>) {
  const text: VerificationEmailCopy = {
    preview: `${code} is your verification code`,
    heading: "Confirm your email address",
    intro: "Enter this code to finish signing in. It works once, and only for this device.",
    expiry: `The code expires in ${expiresInMinutes} ${expiresInMinutes === 1 ? "minute" : "minutes"}.`,
    support: (
      <>
        Didn’t ask for this code? Ignore this email, or <EmailLink href={supportUrl}>tell our team</EmailLink>.
      </>
    ),
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview} headerAlign="center">
      <EmailHeading size="heading-2" align="center">
        {text.heading}
      </EmailHeading>
      <EmailText align="center">{text.intro}</EmailText>
      <EmailOneTimeCode>{code}</EmailOneTimeCode>
      <EmailCaption align="center" className="mb-6">
        {text.expiry}
      </EmailCaption>
      <EmailText align="center" className="mb-0">
        {text.support}
      </EmailText>
    </EmailBrandLayout>
  );
}

export type EmailReceiptLine = { label: string; value: string };

export type ReceiptEmailCopy = {
  preview: string;
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
  total: ReactNode;
  payment: ReactNode;
  action: ReactNode;
};

export function ReceiptEmail({
  orderNumber,
  orderDate,
  lines,
  total,
  paymentMethod,
  invoiceUrl,
  copy,
  ...message
}: EmailMessageProps & {
  orderNumber: string;
  orderDate: string;
  lines: EmailReceiptLine[];
  total: string;
  paymentMethod: string;
  invoiceUrl: string;
} & EmailCopyProps<ReceiptEmailCopy>) {
  const text: ReceiptEmailCopy = {
    preview: `Receipt ${orderNumber} · ${total}`,
    eyebrow: "Receipt",
    heading: "Thanks for your order.",
    intro: (
      <>
        Order <EmailInlineCode>{orderNumber}</EmailInlineCode> was confirmed on {orderDate}. Keep this receipt for your records.
      </>
    ),
    total: "Total",
    payment: `Paid with ${paymentMethod}.`,
    action: "View invoice",
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview}>
      <EmailCaption eyebrow className="mb-6">
        {text.eyebrow}
      </EmailCaption>
      <EmailHeading size="heading-3">{text.heading}</EmailHeading>
      <EmailText>{text.intro}</EmailText>
      <EmailPanel>
        {lines.map((line) => (
          <EmailDetailRow dir={message.dir} key={line.label} label={line.label} value={line.value} />
        ))}
        <EmailDivider className="my-3" />
        <EmailDetailRow dir={message.dir} label={text.total} value={total} emphasis />
      </EmailPanel>
      <EmailCaption className="mb-6">{text.payment}</EmailCaption>
      <EmailButton href={invoiceUrl}>{text.action}</EmailButton>
    </EmailBrandLayout>
  );
}

export type EmailReleaseSection = { title: string; changes: string[] };

export type ReleaseNotesEmailCopy = {
  preview: string;
  eyebrow: ReactNode;
  heading: ReactNode;
  action: ReactNode;
};

export function ReleaseNotesEmail({
  version,
  summary,
  sections,
  migration,
  changelogUrl,
  copy,
  ...message
}: EmailBrandProps & {
  version: string;
  summary: string;
  sections: EmailReleaseSection[];
  migration?: { notes: string; language: PrismLanguage; code: string };
  changelogUrl: string;
} & EmailCopyProps<ReleaseNotesEmailCopy>) {
  const text: ReleaseNotesEmailCopy = {
    preview: `What shipped in ${version}`,
    eyebrow: `Release ${version}`,
    heading: "What shipped this month.",
    action: "Read the full changelog",
    ...copy,
  };
  return (
    <EmailBrandLayout {...message} preview={text.preview}>
      <EmailCaption eyebrow className="mb-6">
        {text.eyebrow}
      </EmailCaption>
      <EmailHeading size="heading-2">{text.heading}</EmailHeading>
      <EmailText>{summary}</EmailText>
      {sections.map((section) => (
        <EmailSection key={section.title} className="mb-4">
          <EmailHeading as="h2" size="heading-3">
            {section.title}
          </EmailHeading>
          <EmailBulletList dir={message.dir} items={section.changes} />
        </EmailSection>
      ))}
      {migration ? (
        <>
          <EmailMarkdown theme={message.theme} variant={message.variant} dir={message.dir}>
            {migration.notes}
          </EmailMarkdown>
          <EmailCodeBlock theme={message.theme} language={migration.language} code={migration.code} />
        </>
      ) : null}
      <EmailButton href={changelogUrl}>{text.action}</EmailButton>
    </EmailBrandLayout>
  );
}
