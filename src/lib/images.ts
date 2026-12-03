// Mencari foto di folder public/ saat build.
// Cukup taruh file dengan nama yang sesuai, situs akan memakainya otomatis.
import fs from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");
const exts = ["webp", "jpg", "jpeg", "png", "avif"];

/** Foto profil: public/images/profile/portrait.(webp|jpg|png) */
export function findPortrait(): string | null {
  for (const ext of exts) {
    const rel = `/images/profile/portrait.${ext}`;
    if (fs.existsSync(path.join(publicDir, rel))) return rel;
  }
  return null;
}

/** Foto dokumentasi: semua gambar di public/images/documentation, urut nama file */
export function findDocumentation(): string[] {
  const dir = path.join(publicDir, "images", "documentation");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => exts.includes(f.split(".").pop()?.toLowerCase() ?? ""))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/images/documentation/${f}`);
}
