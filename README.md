# Hetvi Adhikar Bhamre — Personal Portfolio

A modern, responsive, dark-themed personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed to highlight work equally across **Software Development**, **Artificial Intelligence**, **UI/UX Design**, and **Frontend Development**.

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── Hetvi_Bhamre_Resume.pdf   # Actual resume PDF served for direct download
│   │   ├── hetvi-photo.jpg           # Hero portrait photograph
│   │   ├── nmims-logo.jpg            # SVKM's NMIMS logo
│   │   └── projects/                 # Bespoke project illustrations
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/                       # AmbientBackground, SectionHeading, BackToTop
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Expertise.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts              # Single source of truth for all content & links
│   ├── lib/
│   │   └── accents.ts                # Consistent violet/blue/cyan/indigo accent tokens
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── vercel.json
└── vite.config.ts
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (default: `http://localhost:5173`).

### Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your portfolio repository.
4. Vercel will automatically detect `vercel.json` and Vite with:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.

`vercel.json` also configures clean SPA routing and `Content-Disposition: attachment` headers for `/assets/Hetvi_Bhamre_Resume.pdf`.

## Contact Form Behavior & Optional Backend Setup

Clicking **Prepare Message** validates all fields and immediately opens the visitor's default email app (`mailto:`) pre-filled with the recipient (`hetvibhamare@gmail.com`), subject, and formatted message body. Because no backend server is required, this works directly on Vercel. It also displays **Open Email App**, **Open in Gmail (Web)**, and **Copy Draft** buttons in case a visitor's device does not have a default mail client configured.

To enable direct silent form submissions later, connect one of these services in `src/components/Contact.tsx`:
- **Formspree:** Create a form endpoint and `fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', ... })`.
- **Web3Forms:** Submit JSON with your access key via `https://api.web3forms.com/submit`.
- **EmailJS:** Use `@emailjs/browser` with your service ID, template ID, and public key.

## Updating Content

All personal details, expertise cards, skills, projects, GitHub links, education, and achievements live in `src/data/portfolio.ts`. Update assets inside `public/assets/` while keeping the same filenames (or update paths in `src/data/portfolio.ts`).
