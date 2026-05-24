<div align="center">

# 🧪 Sense Technology
### سينس تكنولوجي

A bilingual (Arabic / English) corporate website for **Sense Technology** — a chemical engineering company in Egypt that supplies scientific & laboratory equipment and serves as an authorized distributor for **Mantech (Canada)** and **Quality & Innovation Technologies (Jordan)**.

<br />

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-0A4D8C?style=for-the-badge)](https://sense-technology-is5t.vercel.app/ar/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://sense-technology-is5t.vercel.app/ar/)

</div>

---

## 🛠️ Built With

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

<div align="center">

#### Also using

![next--intl](https://img.shields.io/badge/next--intl-FF6B6B?style=flat-square)
![next--themes](https://img.shields.io/badge/next--themes-8B5CF6?style=flat-square)
![Lucide_Icons](https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square)
![React_Hot_Toast](https://img.shields.io/badge/React_Hot_Toast-FF4B4B?style=flat-square)
![Web3Forms](https://img.shields.io/badge/Web3Forms-3B82F6?style=flat-square)

</div>

---

## ✨ Features

- 🌍 **Fully bilingual** — Arabic (default) and English with automatic **RTL ⇄ LTR** switching
- 🌓 **Light & Dark mode** with system preference detection and instant toggle
- 📱 **Fully responsive** — mobile-first design that scales from 320 px phones to 4K screens
- ⚡ **Static export** — pre-rendered HTML for every route, lightning-fast on any host
- 📨 **Smart contact form** — Web3Forms-powered with automatic fallback to the visitor's email client
- 💬 **WhatsApp integration** — floating click-to-chat button with pre-filled localized message
- 🎨 **Custom brand identity** — Scientific Blue palette, gradient highlights, branded animations
- 🚀 **SEO ready** — meta tags, Open Graph, Twitter cards, favicons, semantic HTML
- ♿ **Accessible** — ARIA labels, keyboard-navigable, visible focus rings, proper contrast
- 🔄 **CI/CD** — automatic deploys to Vercel on every push to `main`

---

## 📄 Pages

| Page | Description |
|---|---|
| 🏠 **Home** | Hero, services preview, partners spotlight, why-us, CTA |
| 👤 **About** | Company story, founder bio (Eng. Wael Elsharkawy), vision & mission |
| 🔧 **Services** | Equipment supply, technical support, gas solutions, consulting + 4-step process |
| 📦 **Products** | Mantech & Quality & Innovation showcase with interactive filters |
| 🤝 **Partners** | Detailed strategic-partnership information |
| ✉️ **Contact** | Validated form + direct contact info (phone, WhatsApp, email, address) |

Each page is generated in two language versions (`/ar/*` and `/en/*`) for a total of **18 static routes**.

---

## 🚀 Run locally

```bash
# 1. Install dependencies
npm install

# 2. Add environment variables
cp .env.local.example .env.local
# then fill in NEXT_PUBLIC_WEB3FORMS_KEY

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you'll be redirected to `/ar`.

To build the static site:

```bash
npm run build
```

The output is in `out/` — upload it to any static host (Vercel, Hostinger, Netlify, etc.).

---

<div align="center">

Crafted with ❤️ in Egypt by [**@haninotarek**](https://github.com/haninotarek)

</div>
