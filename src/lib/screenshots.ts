import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Project } from "@/content/projects";

/** Lists the images that are really in public/projects/<slug>, in file-name order. */
export function availableScreenshots({ slug, name }: Project) {
  const folder = join(process.cwd(), "public", "projects", slug);
  if (!existsSync(folder)) return [];

  return readdirSync(folder)
    .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
    .sort()
    .map((file) => ({
      src: `/projects/${slug}/${file}`,
      alt: `${name} screenshot: ${file.replace(/^\d+-|\.\w+$/g, "").replaceAll("-", " ")}`,
    }));
}
