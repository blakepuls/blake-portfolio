import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { getSections, getSummary, type Section } from "./markdown";

export type Tech = { name: string; icon?: string };
export type Thumbnail = { src: string; width: number; height: number };

export type Project = {
  id: string;
  title: string;
  year: string;
  tech: Tech[];
  /** Undefined when the source is private. */
  sourceUrl?: string;
  thumbnail?: Thumbnail;
  /** Optional variant shown in light mode in place of `thumbnail`. */
  thumbnailLight?: Thumbnail;
  /** Frontmatter `summary`, or the opening of the body. */
  summary: string;
  /** What I do on it. */
  role?: string;
  /** Still being worked on since `year`. */
  ongoing: boolean;
  sections: Section[];
  body: string;
  order: number;
};

export type Writeup = {
  id: string;
  name: string;
  difficulty: string;
  os: string;
  /** Active machines can't be written about publicly, so they have no body. */
  active: boolean;
  /** Frontmatter `summary`, or the section titles. */
  summary: string;
  sections: Section[];
  body: string;
};

const PUBLIC_DIR = path.join(process.cwd(), "public");
const ICON_NAMES: Record<string, string> = {
  "C#": "csharp",
  ".NET": "dotnet",
  Supabase: "supabase",
  "Tailwind CSS": "tailwindcss",
};
export const DIFFICULTIES = ["Easy", "Medium", "Hard", "Insane"];

function readMarkdown(directory: string) {
  const root = path.join(process.cwd(), "src", directory);

  return fs
    .readdirSync(root)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(root, fileName), "utf8"),
      );
      return {
        id: fileName.replace(/\.md$/, "").toLowerCase(),
        data,
        body: content,
      };
    });
}

function readTech(name: string): Tech {
  const icon = `/images/technology/${ICON_NAMES[name] ?? name}.svg`;
  return { name, icon: fs.existsSync(PUBLIC_DIR + icon) ? icon : undefined };
}

// Reads the size from the file header. Some ".png" thumbnails are really WebP.
function readThumbnail(src?: string): Thumbnail | undefined {
  if (!src || src === "N/A") return undefined;
  return readImageSize(src) ?? { src, width: 1600, height: 900 };
}

/** Size of an image under public/, or undefined if it can't be read. */
export function readImageSize(src: string): Thumbnail | undefined {
  const fullPath = PUBLIC_DIR + src;
  if (!fs.existsSync(fullPath)) return undefined;

  const file = fs.readFileSync(fullPath);
  if (file.toString("latin1", 1, 4) === "PNG") {
    return { src, width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
  }
  if (file.toString("latin1", 8, 15) === "WEBPVP8" && file[15] === 0x20) {
    return {
      src,
      width: file.readUInt16LE(26) & 0x3fff,
      height: file.readUInt16LE(28) & 0x3fff,
    };
  }
  return undefined;
}

const yearRank = (year: string) =>
  year === "Current" ? Infinity : Number(year);

/** Current projects first, then newest to oldest, then by `order`. */
export function getProjects(): Project[] {
  return readMarkdown("projects")
    .map(({ id, data, body }) => ({
      id,
      title: data.title,
      year: String(data.year),
      tech: (data.techUsed ?? []).map(readTech),
      sourceUrl: data.private ? undefined : data.sourceCodeLink,
      thumbnail: readThumbnail(data.thumbnail),
      thumbnailLight: readThumbnail(data.thumbnailLight),
      summary: data.summary ?? getSummary(body),
      role: data.role,
      ongoing: Boolean(data.ongoing),
      sections: getSections(body),
      body,
      order: data.order ?? 999,
    }))
    .sort((a, b) =>
      a.year === b.year
        ? a.order - b.order
        : yearRank(b.year) - yearRank(a.year),
    );
}

/** Hardest first. Files without a name in their frontmatter are drafts. */
export function getWriteups(): Writeup[] {
  return readMarkdown("writeups")
    .filter(({ data }) => data.name)
    .map(({ id, data, body }) => {
      // Never let an active machine's notes reach a page.
      const active = Boolean(data.active);
      const sections = active ? [] : getSections(body);

      return {
        id,
        name: data.name,
        difficulty: data.difficulty,
        os: data.os,
        active,
        summary: active
          ? ""
          : data.summary ?? sections.map(({ title }) => title).join(", "),
        sections,
        body: active ? "" : body,
      };
    })
    .sort(
      (a, b) =>
        DIFFICULTIES.indexOf(b.difficulty) - DIFFICULTIES.indexOf(a.difficulty),
    );
}

/** The writeups that get a page: everything but active machines. */
export const getPublishedWriteups = () =>
  getWriteups().filter((writeup) => !writeup.active);
