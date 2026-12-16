import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import path from "node:path";

export type Work = {
  slug: string;
  cover: string;
};

const order = new Intl.Collator("zh-CN", { numeric: true });

export function getWorks(): Work[] {
  const directory = path.join(process.cwd(), "public", "images", "works");
  return readdirSync(directory, { withFileTypes: true })
    .filter(file => file.isFile() && !file.name.startsWith(".") &&
      /\.(jpe?g|png|webp|avif|gif)$/i.test(file.name))
    .map(file => file.name)
    .sort((a, b) => order.compare(a, b) || (a < b ? -1 : a > b ? 1 : 0))
    .map(name => {
      // Preserve existing .jpg links. Other names use a URL-safe, stable ID.
      const slug = /^[a-z0-9-]+\.jpg$/.test(name)
        ? path.parse(name).name
        : `img_${createHash("sha256").update(name).digest("hex").slice(0, 20)}`;
      return { slug, cover: `/images/works/${encodeURIComponent(name)}` };
    });
}
