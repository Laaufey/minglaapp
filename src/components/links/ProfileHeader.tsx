import Image from "next/image";

export function ProfileHeader({
  name,
  avatarSrc,
  avatarAlt,
}: {
  name: string;
  avatarSrc: string;
  avatarAlt: string;
}) {
  return (
    <div className="flex flex-col items-center">
      {/* The logo image already conveys the Mingla wordmark, both visually
          and via its alt text, so it stands in as the page's h1 rather
          than repeating the name as separate text underneath it. */}
      <h1 aria-label={name}>
        <Image
          src={avatarSrc}
          alt={avatarAlt}
          width={844}
          height={265}
          priority
          className="h-auto w-56 sm:w-64"
        />
      </h1>
    </div>
  );
}
