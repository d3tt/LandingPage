# Documentation Images

Place photos of professional activities, seminars, meetings, legal events, academic activities, and professional moments here.

## Recommended

- **Filenames**: `doc-1.jpg`, `doc-2.jpg`, `doc-3.jpg`, etc. (up to 6)
- **Aspect ratios**: Mix of 4:3 (landscape), 3:4 (portrait), and 1:1 (square)
- **Minimum resolution**: 800px on the shortest side
- **Recommended resolution**: 1200px+ on the longest side
- **Format**: WebP preferred, JPEG acceptable
- **Content**: Professional settings — seminars, conferences, meetings, academic events

## How to Replace

1. Place your image files in this directory (`/public/images/documentation/`)
2. Open `src/components/DocumentationGallery.astro`
3. Replace the placeholder `<div>` elements with `<img>` tags:
   ```html
   <img
     src="/images/documentation/doc-1.webp"
     alt="Describe the activity or event"
     class="w-full h-full object-cover"
     loading="lazy"
   />
   ```
4. Update the `alt` attribute with a meaningful description of each photo
5. Maintain the grid layout — the first and fourth items span more space

## Suggested Layout

| Slot | Recommended Aspect | Position |
|------|-------------------|----------|
| 1    | 4:3 (landscape)   | Large, spans 2 columns |
| 2    | 3:4 (portrait)    | Standard |
| 3    | 4:3 (landscape)   | Standard |
| 4    | 3:4 (portrait)    | Standard |
| 5    | 4:3 (landscape)   | Large, spans 2 columns |
| 6    | 1:1 (square)      | Standard |
