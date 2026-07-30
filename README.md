# Tap Water — Design Agency Homepage

A brutalist-themed homepage for a fictional design agency, built as part of the Next.js Developer Internship task-based evaluation.

**Live Site:** https://tap-water-two.vercel.app/
**Repository:** https://github.com/Vincentmx2000/Tap-Water

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** lucide-react
- **Image Optimization:** next/image
- **Deployment:** Vercel

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Vincentmx2000/Tap-Water.git
cd Tap-Water
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.

---

## Project Structure

```
app/
  layout.js       # Root layout, metadata, fonts
  page.js         # Homepage — composes all sections
  globals.css     # Tailwind base styles and brutalist utility classes

components/
  Hero.jsx        # Agency name, tagline, CTA buttons, marquee background
  Services.jsx    # 4 service cards (UI/UX, Web Dev, Branding, Digital Marketing)
  About.jsx       # Agency story and stats
  Portfolio.jsx   # Project grid with hover overlays
  Contact.jsx     # Contact form with client-side validation

public/
  projects/       # Portfolio thumbnail images
```

---

## Features

- Fully responsive layout (mobile, tablet, desktop)
- Brutalist design system — hard shadows, thick borders, high-contrast palette (black, white, yellow)
- Scroll and hover animations across all sections
- Scrolling marquee strip in the hero section
- Client-side form validation with a success state on the contact form
- SEO metadata configured via the App Router `metadata` API
- Image optimization using `next/image`

---

## Assumptions & Notes

- This is a fictional agency built solely for the purpose of this assignment; all client names and project case studies in the Portfolio section are placeholder content.
- The contact form is client-side only — it validates input and displays a success message, but does not send data to a backend or email service, since no backend was specified in the task requirements.
- Portfolio thumbnails are custom-built SVG placeholders rather than real client images, in line with "no heavy pre-built templates."
- Dark mode toggle was not implemented, as the color system (black/white/yellow) was designed to work as a single deliberate theme rather than a light/dark pair.

---

## Design Decisions

The brutalist direction was chosen deliberately over a softer/corporate look to make a stronger first impression within the evaluation criteria for UI quality and creativity — using a restrained 3-color palette (black, white, yellow), bold uppercase typography, and hard offset shadows instead of soft ones.
