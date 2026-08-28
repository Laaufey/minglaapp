import type { Metadata } from "next";
import { ProfileHeader } from "@/components/links/ProfileHeader";
import { LinkCard } from "@/components/links/LinkCard";
import { SocialLinks } from "@/components/links/SocialLinks";
import { LinksFooter } from "@/components/links/LinksFooter";
import { linksPageConfig } from "@/lib/links-config";
import { siteConfig } from "@/lib/site-config";
import { cloudColorSequence, linkIcons } from "@/components/links/icons";

const description =
  "All of Mingla's links in one place — the product, the blog, help, careers, and our social profiles.";

export const metadata: Metadata = {
  title: "Linktree",
  description,
  alternates: {
    canonical: "/linktree",
  },
  openGraph: {
    type: "profile",
    url: `${siteConfig.url}/linktree`,
    title: `Linktree | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Linktree | ${siteConfig.name}`,
    description,
  },
};

export default function LinksPage() {
  const { profile, featuredLink, primaryLinks, socialLinks, contactEmail } =
    linksPageConfig;
  const MailIcon = linkIcons.mail;
  const cards = featuredLink ? [featuredLink, ...primaryLinks] : primaryLinks;

  return (
    <div className="links-theme flex min-h-screen flex-col items-center bg-surface-alt px-6 py-10 sm:py-12 lg:px-8">
      <main
        id="main"
        className="flex w-full max-w-sm flex-1 flex-col items-center sm:max-w-md lg:max-w-240"
      >
        <ProfileHeader
          name={profile.name}
          avatarSrc={profile.avatarSrc}
          avatarAlt={profile.avatarAlt}
        />

        <ul className="mt-6 flex w-full flex-col gap-3 sm:gap-4 lg:mt-8 lg:gap-5">
          {cards.map((link, index) => (
            <li key={link.id}>
              <LinkCard
                href={link.href}
                label={link.label}
                description={link.description}
                badge={link.badge}
                icon={link.icon}
                cloudColor={cloudColorSequence[index % cloudColorSequence.length]!}
              />
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <SocialLinks links={socialLinks} />
        </div>

        {contactEmail && (
          <a
            href={`mailto:${contactEmail}`}
            className="mt-8 inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
          >
            <MailIcon className="h-5 w-5" aria-hidden="true" />
            {contactEmail}
          </a>
        )}

        <LinksFooter />
      </main>
    </div>
  );
}
