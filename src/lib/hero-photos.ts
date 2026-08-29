import { readdirSync } from "node:fs";
import path from "node:path";

export type HeroPhoto = {
  id: string;
  src: string;
  alt: string;
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

// Optional hand-written alt text for specific files. Anything else dropped
// into /public/heroes is picked up automatically with a plain alt fallback,
// so adding more photos later needs no code change here.
const ALT_TEXT: Record<string, string> = {
  "img7.jpg":
    "Three friends walking along a beach carrying colourful surfboards, pine trees behind them",
  "img9.jpg":
    "A tennis racket and two tennis balls resting on a clay court in dramatic afternoon light",
  "img11.jpg": "Two friends jumping through ocean waves, arms raised, seen from behind",
  "img12.jpg": "Sunlit swimsuits hanging to dry, cast as shadows across a fabric backdrop",
  "img13.jpg": "An airport departures board listing destinations from Helsinki to Tokyo",
  "img14.JPG":
    "A turquoise glacial lake framed by snow-capped mountain peaks and pine forest",
};

// Sorts by the first number found in each filename (so img7, img9, img11...
// order correctly) rather than plain string order, which would put img11
// before img7.
function leadingNumber(filename: string): number {
  const match = filename.match(/\d+/);
  return match ? parseInt(match[0], 10) : Number.POSITIVE_INFINITY;
}

// Server-only (reads the filesystem) — call this from a Server Component
// and pass the result down as props. Reads whatever images currently live
// in /public/heroes, so dropping new files in there is enough for them to
// show up on the next request/build.
export function getHeroPhotos(): HeroPhoto[] {
  const dir = path.join(process.cwd(), "public", "heroes");

  let files: string[];
  try {
    files = readdirSync(dir).filter((file) =>
      IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()),
    );
  } catch {
    return [];
  }

  files.sort((a, b) => leadingNumber(a) - leadingNumber(b) || a.localeCompare(b));

  return files.map((file) => ({
    id: file,
    src: `/heroes/${file}`,
    alt: ALT_TEXT[file] ?? "A candid travel or friendship photo from the Mingla community",
  }));
}
