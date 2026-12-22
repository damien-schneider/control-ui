import { Fragment, type ReactNode } from "react";
import { Img, Section } from "react-email";
import {
  EmailCaption,
  type EmailDirection,
  EmailDivider,
  type EmailFooterPlacement,
  EmailMutedLink,
  emailAlignClass,
  emailSides,
} from "./email";

export type EmailNavLink = { label: string; href: string };

export const emailSocialPlatformNames = {
  x: "X",
  bluesky: "Bluesky",
  threads: "Threads",
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
  github: "GitHub",
  discord: "Discord",
  slack: "Slack",
  mastodon: "Mastodon",
} as const;

export type EmailSocialPlatform = keyof typeof emailSocialPlatformNames;
export type EmailSocialLink = { href: string; iconAlt?: string } & (
  | { platform: EmailSocialPlatform; label?: string; iconUrl?: string }
  | { platform?: undefined; label: string; iconUrl?: string }
);
export type EmailFooterAlign = "start" | "center";

function separatedLinks(links: EmailNavLink[]) {
  return links.map((link, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: links are positional content; two may share an href.
    <Fragment key={index}>
      {index > 0 ? " · " : null}
      <EmailMutedLink href={link.href}>{link.label}</EmailMutedLink>
    </Fragment>
  ));
}

export function EmailFooter({
  children,
  align = "start",
  placement = "inside",
  dir,
  className = "",
}: {
  children: ReactNode;
  align?: EmailFooterAlign;
  placement?: EmailFooterPlacement;
  dir?: EmailDirection;
  className?: string;
}) {
  const alignClass = emailAlignClass(align, dir);
  return (
    <>
      {placement === "inside" ? <EmailDivider /> : null}
      <Section className={`${placement === "inside" ? "" : "pt-6"} ${alignClass} ${className}`}>{children}</Section>
    </>
  );
}

export function EmailFooterLegal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <Section className={`mt-6 ${className}`}>{children}</Section>;
}

function resolveSocialLink(link: EmailSocialLink, iconBaseUrl?: string) {
  const label = link.platform ? (link.label ?? emailSocialPlatformNames[link.platform]) : link.label;
  const base = iconBaseUrl?.replace(/\/$/, "");
  const iconUrl = link.iconUrl ?? (link.platform && base ? `${base}/${link.platform}.png` : undefined);
  return { label, iconUrl, alt: link.iconAlt ?? label };
}

const socialGapClasses = { left: "ml-3", right: "mr-3" };

export function EmailSocialLinks({
  links,
  iconBaseUrl,
  iconSize = 24,
  dir,
  className = "",
}: {
  links: EmailSocialLink[];
  iconBaseUrl?: string;
  iconSize?: number;
  dir?: EmailDirection;
  className?: string;
}) {
  const sides = emailSides(dir);
  if (links.length === 0) return null;
  return (
    <Section className={`mb-4 ${className}`}>
      {links.map((link, index) => {
        const { label, iconUrl, alt } = resolveSocialLink(link, iconBaseUrl);
        const spacing = index < links.length - 1 ? socialGapClasses[sides.end] : "";
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: links are positional content; two may share an href.
          <Fragment key={index}>
            {index > 0 ? " " : null}
            <EmailMutedLink href={link.href} className={`${iconUrl ? "no-underline" : "underline"} ${spacing}`}>
              {iconUrl ? <Img src={iconUrl} alt={alt} width={iconSize} height={iconSize} className="inline-block align-middle" /> : label}
            </EmailMutedLink>
          </Fragment>
        );
      })}
    </Section>
  );
}

export function EmailFooterLinks({ links, className = "" }: { links: EmailNavLink[]; className?: string }) {
  if (links.length === 0) return null;
  return <EmailCaption className={`mb-2 ${className}`}>{separatedLinks(links)}</EmailCaption>;
}

export function EmailAddress({ company, lines, className = "" }: { company: string; lines: string[]; className?: string }) {
  return (
    <EmailCaption className={`mb-2 ${className}`}>
      <strong className="font-semibold">{company}</strong>
      {lines.map((line, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: address lines are positional content; two may repeat.
        <Fragment key={index}>
          <br />
          {line}
        </Fragment>
      ))}
    </EmailCaption>
  );
}

export type EmailUnsubscribeProps = {
  unsubscribeUrl: string;
  preferencesUrl?: string;
  unsubscribeLabel?: string;
  preferencesLabel?: string;
  className?: string;
};

export function EmailUnsubscribe({
  unsubscribeUrl,
  preferencesUrl,
  unsubscribeLabel = "Unsubscribe",
  preferencesLabel = "Manage preferences",
  className = "",
}: EmailUnsubscribeProps) {
  const unsubscribe = { label: unsubscribeLabel, href: unsubscribeUrl };
  const links = preferencesUrl ? [unsubscribe, { label: preferencesLabel, href: preferencesUrl }] : [unsubscribe];
  return <EmailCaption className={`mb-2 ${className}`}>{separatedLinks(links)}</EmailCaption>;
}
