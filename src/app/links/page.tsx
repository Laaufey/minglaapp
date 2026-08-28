import type { Metadata } from "next";
import { ProfileHeader } from "@/components/links/ProfileHeader";
import { LinkCard } from "@/components/links/LinkCard";
import { SocialLinks } from "@/components/links/SocialLinks";
import { LinksFooter } from "@/components/links/LinksFooter";
import { linksPageConfig } from "@/lib/links-config";
import { siteConfig } from "@/lib/site-config";
import { linkIcons } from "@/components/links/icons";

const description =
  "All of Mingla's links in one place — the product, the blog, help, careers, and our social profiles.";

export const metadata: Metadata = {
  title: "Links",
  description,
  alternates: {
    canonical: "/links",
  },
  openGraph: {
    type: "profile",
    url: `${siteConfig.url}/links`,
    title: `Links | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Links | ${siteConfig.name}`,
    description,
  },
};

export default function LinksPage() {
  const { profile, featuredLink, primaryLinks, socialLinks, contactEmail } =
    linksPageConfig;
  const MailIcon = linkIcons.mail;

  return (
    <div className="links-theme flex min-h-screen flex-col items-center bg-surface-alt px-6 py-14">
      <main id="main" className="flex w-full max-w-sm flex-1 flex-col items-center">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          avatarSrc={profile.avatarSrc}
          avatarAlt={profile.avatarAlt}
        />

        <div className="mt-8 flex w-full flex-col gap-3">
          {featuredLink && (
            <LinkCard
              featured
              href={featuredLink.href}
              label={featuredLink.label}
              description={featuredLink.description}
              badge={featuredLink.badge}
              icon={featuredLink.icon}
            />
          )}

          <ul className="flex flex-col gap-3">
            {primaryLinks.map((link) => (
              <li key={link.id}>
                <LinkCard
                  href={link.href}
                  label={link.label}
                  description={link.description}
                  badge={link.badge}
                  icon={link.icon}
                />
              </li>
            ))}
          </ul>
        </div>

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
