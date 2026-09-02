import { Hero } from "@/components/sections/Hero";
import { Possibilities } from "@/components/sections/Possibilities";
import { Scrapbook } from "@/components/sections/Scrapbook";
import { Quote } from "@/components/ui/Quote";
import { WaitlistModal } from "@/components/waitlist/WaitlistModal";
import { WaitlistModalProvider } from "@/components/waitlist/WaitlistModalContext";
import { getHeroPhotos } from "@/lib/hero-photos";
import { getScrapbookPhotos } from "@/lib/scrapbook-photos";

export default function Home() {
  const heroPhotos = getHeroPhotos();
  const scrapbookPhotos = getScrapbookPhotos();

  return (
    <WaitlistModalProvider>
      <main id="main" className="flex-1">
        <Hero photos={heroPhotos} />
        <Quote
          as="h2"
          id="intro-heading"
          size="md"
          section
          background="bg-[#9acde7]"
          color="text-white"
          className="mx-auto max-w-2xl"
        >
          Mingla is an app for women, by women.
          <br className="hidden sm:block" /> Meet. Discover. Connect.
        </Quote>
        <Possibilities />
        <Scrapbook photos={scrapbookPhotos} />
      </main>
      <WaitlistModal />
    </WaitlistModalProvider>
  );
}
