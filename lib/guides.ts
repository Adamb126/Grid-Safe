import { readFile, readdir } from "fs/promises";
import path from "path";
import matter from "gray-matter";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GuideFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  keywords: string[];
  faq?: FaqItem[];
}

export interface GuideSummary extends GuideFrontmatter {
  slug: string;
}

export interface Guide extends GuideSummary {
  content: string;
}

const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

export async function getGuideSlugs(): Promise<string[]> {
  const files = await readdir(GUIDES_DIR);
  return files.filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));
}

export async function getGuide(slug: string): Promise<Guide> {
  const raw = await readFile(path.join(GUIDES_DIR, `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    content,
    ...(data as GuideFrontmatter),
  };
}

export async function getAllGuides(): Promise<GuideSummary[]> {
  const slugs = await getGuideSlugs();
  const guides = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await readFile(path.join(GUIDES_DIR, `${slug}.mdx`), "utf-8");
      const { data } = matter(raw);
      return { slug, ...(data as GuideFrontmatter) };
    })
  );
  return guides.sort((a, b) => (a.date < b.date ? 1 : -1));
}
