# Profile Images

Place the professional portrait photo of Imeldalius here.

## Recommended

- **Filename**: `portrait.jpg` or `portrait.webp`
- **Aspect ratio**: 3:4 (portrait orientation)
- **Minimum resolution**: 800 x 1067 px
- **Recommended resolution**: 1200 x 1600 px
- **Format**: WebP preferred, JPEG acceptable
- **Style**: Professional headshot or editorial portrait, neutral background

## How to Replace

1. Place your image file in this directory (`/public/images/profile/`)
2. Open `src/components/Hero.astro`
3. Replace the placeholder `<div>` with:
   ```html
   <img
     src="/images/profile/portrait.webp"
     alt="Imeldalius, SH., MH., C.Med., CLD"
     class="w-full h-full object-cover"
     loading="eager"
   />
   ```
4. Also update the About page portrait in `src/pages/tentang.astro` similarly
