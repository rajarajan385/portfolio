# RAJARAJAN PL — Cinematic Personal Portfolio Website

A dark burgundy, crimson-lit personal portfolio website built for **RAJARAJAN PL** (MCA Student | Aspiring Software Developer, Coimbatore, Tamil Nadu, India) using React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lucide React.

## Highlights

- **Cinematic Design Language**: Deep obsidian and dark burgundy surfaces, volumetric crimson gradient lighting, glassmorphism spotlight cards, film grain overlay, and oversized `Syne` display typography paired with `Space Grotesk` and `JetBrains Mono`.
- **Smooth Animations**:
  - Animated curtain preloader with crimson progress beam.
  - Desktop glowing magnetic custom cursor (automatically disabled on touch devices and when `prefers-reduced-motion` is enabled).
  - Magnetic CTA buttons with shimmer sweep.
  - GSAP entrance stagger in the Hero section.
  - GSAP `ScrollTrigger` scroll-scrubbed vertical beam for the Education Timeline.
  - Framer Motion `layoutId` active navigation pill and skill category filter tabs.
- **Responsive Across Devices**: Fluid layout tested for desktop, laptop, tablet, and mobile viewports with a full-screen mobile navigation drawer.
- **Factual Resume Content**: All details come directly from Rajarajan PL's resume — no invented work experience, fake skill percentages, or fabricated certificates.
- **Downloadable Resume PDF**: Bundled at `public/RAJARAJAN_PL_Resume.pdf` and wired to both the Navbar and Hero download buttons.
- **Validated Contact Form**: Client-side validation with email draft (`mailto:`) launch, one-click email/phone copy buttons, and direct Call / Email / LinkedIn actions.

## Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS 4, JavaScript (ES Modules)
- **Animations**: Framer Motion, GSAP (+ ScrollTrigger)
- **Icons**: Lucide React

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── profile-photo.jpg          # Studio portrait (falls back to placeholder if removed)
│   └── RAJARAJAN_PL_Resume.pdf    # Downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── ProfilePortrait.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   ├── SoftSkills.jsx
│   │   └── SpotlightCard.jsx
│   ├── data/
│   │   └── portfolio.js           # Single source of truth for all personal content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Installation & Running Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL shown in the terminal (typically `http://localhost:5173`).

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Customization Guide

- **Update resume PDF**: Replace `public/RAJARAJAN_PL_Resume.pdf` with an updated resume (note: update your PDF location to Coimbatore, Tamil Nadu, India if you want it to match the website header).
- **Update or hide profile photo**: Replace `public/profile-photo.jpg` with any portrait image, or delete it to display the built-in dark crimson placeholder card.
- **Add AGRI-INFO screenshots**: Update the preview frame in `src/components/Projects.jsx` once real application screenshots are ready.
- **Edit personal data**: All copy, links, education entries, skills, achievements, and contact info live in `src/data/portfolio.js`.
- **Direct server-side contact emails (optional)**: The contact form currently opens the visitor's email client with a pre-filled `mailto:` draft. To send directly without opening an email app, connect `handleSubmit` in `src/components/Contact.jsx` to a service such as Formspree or EmailJS.
