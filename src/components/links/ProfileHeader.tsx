import Image from "next/image";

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
      <Image
        src={avatarSrc}
        alt={avatarAlt}
        width={96}
        height={96}
        priority
        className="h-24 w-24 rounded-full border border-border"
      />
      <h1 className="mt-4 text-xl font-semibold tracking-tight text-ink">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-sm text-ink-soft text-pretty">{bio}</p>
    </div>
  );
}
