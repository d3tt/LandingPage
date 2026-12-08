// ============================================================
// IMELDALIUS — Centralized Website Data
// Edit this file to update all website content
// ============================================================

export const lawyer = {
  name: "Imeldalius",
  credentials: "SH., MH., C.Med., CLD",
  fullName: "Imeldalius, SH., MH., C.Med., CLD",
  roles: ["Dosen", "Lawyer / Advokat", "Mediator"],
  rolesShort: "Dosen, lawyer / advokat, dan mediator",
  tagline:
    "Pendampingan hukum yang profesional, terukur, dan berorientasi pada penyelesaian.",
  phone: "081285315172",
  whatsappNumber: "6281285315172",
  email: "imeldalawyer21@gmail.com",
  copyright: `© ${new Date().getFullYear()} Imeldalius. Hak cipta dilindungi.`,
} as const;

// Alias for components that import "profile"
export const profile = {
  name: lawyer.name,
  fullName: lawyer.fullName,
  credentials: lawyer.credentials,
  degrees: ["SH.", "MH.", "C.Med.", "CLD"],
  roles: lawyer.roles,
  rolesShort: lawyer.rolesShort,
  tagline: lawyer.tagline,
  disclaimer:
    "Informasi pada situs ini bersifat umum dan bukan merupakan pendapat hukum untuk perkara tertentu. Konsultasi dan penanganan perkara dilakukan sesuai fakta dan kebutuhan masing-masing.",
} as const;

// Alias for components that import "contact"
export const contact = {
  phone: lawyer.phone,
  whatsapp: lawyer.phone,
  whatsappNumber: lawyer.whatsappNumber,
  email: lawyer.email,
} as const;

export const whatsapp = {
  baseUrl: `https://wa.me/${lawyer.whatsappNumber}`,
  url: `https://wa.me/${lawyer.whatsappNumber}`,
  defaultMessage:
    "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum.",
  getUrl(message?: string): string {
    const msg = message || whatsapp.defaultMessage;
    return `${whatsapp.baseUrl}?text=${encodeURIComponent(msg)}`;
  },
} as const;

export const office = {
  // Tulis alamat lengkap kantor di sini agar tampil di footer
  address: "Jl. Lintas Selatan RT 002 RW 001, Desa Aur Cina, Kec. Batang Cenaku, Kabupaten Indragiri Hulu, Riau",
  mapsUrl: "https://maps.app.goo.gl/VtWUKn4Lsaa7BfB59",
} as const;

export const socials = [
  { id: "instagram", label: "Instagram", handle: "@amellaw1", url: "https://www.instagram.com/amellaw1" },
  { id: "tiktok", label: "TikTok", handle: "@amellaw.sh.mh.c.med", url: "https://www.tiktok.com/@amellaw.sh.mh.c.med" },
  { id: "facebook", label: "Facebook", handle: "Amellaw", url: "https://www.facebook.com/248718512389017" },
] as const;

export const navigation = {
  home: "/",
  about: "/tentang",
  services: "/layanan",
  items: [
    { label: "Beranda", href: "/" },
    { label: "Tentang", href: "/tentang" },
    { label: "Layanan", href: "/layanan" },
  ],
} as const;

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  whatsappMessage: string;
}

export const services: Service[] = [
  {
    id: "pidana",
    number: "01",
    title: "Pidana",
    description:
      "Konsultasi dan pendampingan dalam persoalan hukum pidana sesuai kebutuhan perkara.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum pidana.",
  },
  {
    id: "perdata",
    number: "02",
    title: "Perdata",
    description:
      "Pendampingan dalam sengketa dan persoalan hukum yang berkaitan dengan hubungan keperdataan.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum perdata.",
  },
  {
    id: "bisnis",
    number: "03",
    title: "Bisnis",
    description:
      "Pendampingan hukum untuk kebutuhan dan persoalan dalam aktivitas bisnis.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum bisnis.",
  },
  {
    id: "parpol",
    number: "04",
    title: "Partai Politik",
    description:
      "Konsultasi dan pendampingan hukum terkait persoalan kegiatan dan organisasi partai politik.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum partai politik.",
  },
  {
    id: "perceraian",
    number: "05",
    title: "Perceraian",
    description:
      "Pendampingan dan konsultasi terkait proses serta persoalan hukum keluarga.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan perceraian.",
  },
  {
    id: "waris",
    number: "06",
    title: "Waris",
    description:
      "Pendampingan dalam persoalan pembagian, hak, dan sengketa waris.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan waris.",
  },
  {
    id: "gono-gini",
    number: "07",
    title: "Gono-Gini",
    description:
      "Pendampingan hukum dalam persoalan pembagian harta bersama sesuai ketentuan yang berlaku.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan gono-gini.",
  },
  {
    id: "tipikor",
    number: "08",
    title: "Tipikor",
    description:
      "Konsultasi dan pendampingan dalam persoalan tindak pidana korupsi.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan tipikor.",
  },
  {
    id: "lainnya",
    number: "09",
    title: "Lainnya",
    description:
      "Persoalan hukum lain yang memerlukan konsultasi dan pendampingan profesional.",
    whatsappMessage:
      "Halo Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum.",
  },
];

export const homeServicePreview = services.filter((s) =>
  ["pidana", "perdata", "bisnis", "perceraian", "waris", "tipikor"].includes(
    s.id
  )
);

export const processSteps = [
  {
    number: "01",
    title: "Konsultasi",
    description: "Memahami persoalan dan kebutuhan hukum yang dihadapi.",
  },
  {
    number: "02",
    title: "Analisis",
    description:
      "Mengkaji posisi hukum berdasarkan fakta dan ketentuan yang berlaku.",
  },
  {
    number: "03",
    title: "Strategi",
    description:
      "Menyusun langkah penanganan yang terukur dan sesuai kebutuhan.",
  },
  {
    number: "04",
    title: "Pendampingan",
    description:
      "Mendampingi proses hukum dengan profesional dan bertanggung jawab.",
  },
] as const;

export const problemChoices = [
  { label: "Pidana", serviceId: "pidana" },
  { label: "Perdata", serviceId: "perdata" },
  { label: "Keluarga", serviceId: "perceraian" },
  { label: "Waris", serviceId: "waris" },
  { label: "Bisnis", serviceId: "bisnis" },
  { label: "Lainnya", serviceId: "lainnya" },
] as const;

export const seo = {
  siteName: "Imeldalius",
  homeTitle:
    "Lawyer & Advokat Inhu (Indragiri Hulu) | Imeldalius, SH., MH., C.Med., CLD",
  homeDescription:
    "Lawyer, advokat, dan pengacara di Indragiri Hulu (Inhu), Riau. Imeldalius, SH., MH., C.Med., CLD melayani konsultasi pidana, perdata, perceraian, waris, dan mediasi. Hubungi via WhatsApp.",
  aboutTitle:
    "Tentang Imeldalius, SH., MH., C.Med., CLD | Advokat & Mediator Inhu",
  aboutDescription:
    "Profil Imeldalius, SH., MH., C.Med., CLD, dosen, advokat, dan mediator bersertifikat di Indragiri Hulu (Inhu), Riau. Pengalaman dan pendekatan dalam penanganan persoalan hukum.",
  servicesTitle:
    "Layanan Hukum di Inhu, Riau | Imeldalius, SH., MH., C.Med., CLD",
  servicesDescription:
    "Layanan pengacara di Indragiri Hulu (Inhu), Riau: pidana, perdata, bisnis, perceraian, waris, gono-gini, tipikor, dan mediasi oleh Imeldalius, SH., MH., C.Med., CLD.",
  ogImage: "/images/og-image.jpg",
  locale: "id_ID",
} as const;

export const disclaimer =
  "Informasi pada situs ini bersifat umum dan bukan merupakan pendapat hukum untuk perkara tertentu. Konsultasi dan penanganan perkara dilakukan sesuai fakta dan kebutuhan masing-masing.";
