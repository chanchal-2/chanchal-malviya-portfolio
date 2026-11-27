# Chanchal Malviya — Portfolio

A cinematic dark editorial portfolio showcasing exploratory data analysis, interactive Power BI dashboards, and web application development.

**Live site:** [https://chanchal-malviya-portfolio.vercel.app/](https://chanchal-malviya-portfolio.vercel.app/)

## Tech Stack

- **React 19** — Component-driven user interface architecture
- **Vite** — High-performance next-generation frontend tooling and bundler
- **Tailwind CSS 4** — Utility-first styling framework with custom dark editorial design system
- **GSAP & ScrollTrigger** — High-performance cinematic animations and scroll-driven typography reveals
- **EmailJS** (`@emailjs/browser`) — Direct client-side message dispatch with mailto fallback

## Run Locally

Clone the repository and install dependencies:

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build
```

## Environment Variables

To enable direct email dispatch via EmailJS, create a `.env.local` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

*(If these variables are omitted or empty, the contact form automatically falls back to opening the user's default email client.)*

## Credits

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
