import { readdirSync } from "node:fs";
import path from "node:path";

export type ScrapbookPhoto = {
  id: string;
  src: string;
  alt: string;
  label?: string;
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

// Optional hand-written alt text / captions for specific files. Anything
// else dropped into /public/imgs is picked up automatically with a plain
// alt fallback and no caption — so adding more photos later needs no code
// change here.
const KNOWN: Record<string, { alt: string; label: string }> = {
  "img1.jpg": {
    alt: "Two friends walking arm in arm down a sunlit street in a Spanish coastal town, a bell tower ahead",
    label: "somewhere new",
  },
  "img2.jpg": {
    alt: "A group of friends floating together on surfboards in turquoise ocean water, seen from above",
    label: "say yes",
  },
  "img3.jpg": {
    alt: "Playful shadow silhouettes of hands reaching toward two cups of coffee on a green outdoor table",
    label: "coffee for two",
  },
  "img4.jpg": {
    alt: "Two friends laughing mid-air in ski gear against a bright blue winter sky",
    label: "winter plans?",
  },
  "img5.jpg": {
    alt: "Two friends in white robes and sheet masks relaxing in bed with wine glasses balanced on their faces",
    label: "spa day",
  },
  "img6.jpg": {
    alt: "Friends reaching for tea and water glasses around a sunlit outdoor table with pastries",
    label: "morning toast",
  },
  "img7.jpg": {
    alt: "Three friends walking along a beach carrying colourful surfboards, pine trees behind them",
    label: "beach days",
  },
  "img8.jpg": {
    alt: "A motion-blurred toast of wine glasses at a candlelit dinner table with white roses",
    label: "cheers to that",
  },
  "img9.jpg": {
    alt: "A tennis racket and two balls resting on a clay court in dramatic afternoon shadow",
    label: "game on",
  },
  "img10.jpg": {
    alt: "Sunset seen through an airplane window, the sun low over a pink and orange sky",
    label: "window seat",
  },
};

// Server-only (reads the filesystem) — call this from a Server Component
// and pass the result down as props. Reads whatever images currently live
// in /public/imgs, so dropping new files in there is enough for them to
// show up on the next request/build.
export function getScrapbookPhotos(): ScrapbookPhoto[] {
  const dir = path.join(process.cwd(), "public", "imgs");

  let files: string[];
  try {
    files = readdirSync(dir).filter((file) =>
      IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()),
    );
  } catch {
    return [];
  }

  files.sort();

  return files.map((file) => {
    const known = KNOWN[file];
    return {
      id: file,
      src: `/imgs/${file}`,
      alt: known?.alt ?? "A candid travel or friendship photo from the Mingla community",
      label: known?.label,
    };
  });
}
