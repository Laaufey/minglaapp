import { Hero } from "@/components/sections/Hero";
import { Scrapbook } from "@/components/sections/Scrapbook";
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
        <Scrapbook photos={scrapbookPhotos} />
      </main>
      <WaitlistModal />
    </WaitlistModalProvider>
  );
}
