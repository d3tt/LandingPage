// Mencari foto di folder public/ saat build.
// Cukup taruh file di folder yang sesuai, situs akan memakainya otomatis.
import fs from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");
const exts = ["webp", "jpg", "jpeg", "png", "avif"];

function imagesIn(rel: string): string[] {
  const dir = path.join(publicDir, rel);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => exts.includes(f.split(".").pop()?.toLowerCase() ?? ""))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/${rel}/${encodeURIComponent(f)}`);
}

/** Foto profil: gambar pertama di public/images/profile (nama file bebas, "portrait" diutamakan) */
export function findPortrait(): string | null {
  const all = imagesIn("images/profile");
  return all.find((f) => /portrait/i.test(f.split("/").pop() ?? "")) ?? all[0] ?? null;
}

/** Foto dokumentasi: semua gambar di public/images/documentation, urut nama file */
export function findDocumentation(): string[] {
  return imagesIn("images/documentation");
}
