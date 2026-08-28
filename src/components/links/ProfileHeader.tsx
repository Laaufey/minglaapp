import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  display: "swap",
});

export function ProfileHeader({
  name,
  bio,
  avatarSrc,
  avatarAlt,
}: {
  name: string;
  bio: string;
  avatarSrc: string;
  avatarAlt: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* The logo image already conveys the Mingla wordmark, both visually
          and via its alt text, so it stands in as the page's h1 rather
          than repeating the name as separate text underneath it. */}
      <h1 aria-label={name}>
        <Image
          src={avatarSrc}
          alt={avatarAlt}
          width={1254}
          height={1254}
          priority
          className="h-28 w-28 rounded-2xl border border-border object-contain shadow-[0_8px_20px_-10px_rgba(43,36,32,0.25)] sm:h-32 sm:w-32"
        />
      </h1>
      <p
        className={`${cormorant.className} mt-4 max-w-xs text-base italic text-ink-soft text-pretty`}
      >
        {bio}
      </p>
    </div>
  );
}
