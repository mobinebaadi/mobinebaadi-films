# Mobinebaadi Films — Next.js Website

Luxury wedding videography website built with Next.js 14, TypeScript, and Cormorant Garamond serif typography.

## Features
- 16:9 intro screen with centered logo and scroll fade
- 3×5 wedding grid — hover to preview video, click to open wedding page
- Videos auto-play on hover (in-place, no page change)
- Individual wedding pages with full-screen video player
- Hamburger menu with full-screen overlay
- Custom cursor with blend-mode difference effect
- Scroll-triggered animations
- Pages: Home, About, Commercial, Contact

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## How to add your content

### 1. Add wedding videos
Open `lib/weddings.ts` and fill in the `videoUrl` field for each couple:

```ts
videoUrl: 'https://player.vimeo.com/video/YOUR_VIDEO_ID',
```

Then in `app/page.tsx`, uncomment the `src` prop on the `<video>` tag:
```tsx
src={wedding.videoUrl}
```

### 2. Add couple photos
For each wedding cell, replace the CSS gradient background with a real image:
```tsx
// In app/page.tsx WeddingCell component
<Image
  src="/images/zeynep-burak.jpg"
  alt="Zeynep & Burak"
  fill
  style={{ objectFit: 'cover' }}
/>
```

Place your images in `public/images/`.

### 3. Update couple names & details
Edit `lib/weddings.ts` — change names, locations, dates, and descriptions.

### 4. Update contact info
Edit `app/contact/page.tsx` — update the email, phone, and Instagram handle.

### 5. Connect the contact form
The form currently shows a success state without sending. To connect it:
- Use a service like [Resend](https://resend.com), [Formspree](https://formspree.io), or [EmailJS](https://emailjs.com)
- Or add a Next.js API route at `app/api/contact/route.ts`

## Deployment
Deploy to [Vercel](https://vercel.com) — connect your GitHub repo and it deploys automatically.

## Font
Uses **Cormorant Garamond** (same as Bottega53) loaded from Google Fonts.
