// Daftar foto situs. Ditulis langsung (tanpa membaca folder) supaya
// tetap berfungsi di semua hosting, termasuk Cloudflare.

/** Foto utama di bagian atas beranda */
export const PORTRAIT = "/images/profile/portrait.webp";

/**
 * Foto dokumentasi kegiatan untuk galeri di halaman Tentang.
 * Taruh file di public/images/documentation/ lalu tulis namanya di sini,
 * misalnya "/images/documentation/01.jpg". Kosong = galeri disembunyikan.
 */
export const DOCUMENTATION: string[] = [];

export function findPortrait(): string | null {
  return PORTRAIT;
}

export function findDocumentation(): string[] {
  return DOCUMENTATION;
}
