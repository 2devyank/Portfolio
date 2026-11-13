# Devyank Nagpal — Modern Kinetic Bento-Grid Portfolio

A modern, high-performance **Kinetic Bento-Grid** web application architected for product startups, engineering leaders, and full-stack/frontend roles.

Built with **React 18 + Vite 5 + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons**.

---

## 🚀 Key Features & Architectural Highlights

- **Kinetic Bento Architecture:**
  - Responsive CSS Grid Bento layout (`max-w-6xl`) collapsing seamlessly into a mobile single-column flow (`375px+`) with zero horizontal overflow.
  - Dynamic 1px hairline border spotlights that react to mouse movements with radial gradients (`useSpotlight` hook).
- **Sticky Glassmorphism Navbar:**
  - Live availability pulse indicator (`Open to Full-Stack / Frontend roles`).
  - Dark Mode First with smooth light/dark theme toggle persisted to `localStorage`.
  - Built-in trigger for Command Palette.
- **Above-the-Fold Hero Bento:**
  - Punchy full-stack bio & positioning.
  - **1-Click "Copy Email"** with celebration confetti microburst (`canvas-confetti`) and toast state.
  - Resume CTA and instant social links (GitHub, LinkedIn).
  - Live IST time clock (Gurugram, India) and 4 impact metric cards.
- **Deep Experience Timeline:**
  - Reverse chronological timeline for **Phot.ai** (SDE-1 Full Stack), **HappilyEver**, and **itmtb Technologies**.
  - Interactive **"Architecture & Specs" accordion** breaking down *System Design*, *Scaling Metrics* (Walmart approvals, 2x Core Web Vitals, 90% crash drop), and *Key Deliverables*.
- **Flagship Projects Bento & Interactive Sandbox:**
  - Asymmetric bento cards showcasing **FabricFlow (Canvas & AI Studio)**, **OmniSync (Multi-channel E-Commerce engine)**, and **EventPulse (Distributed async worker pipeline)**.
  - Live interactive **Fabric.js kinetic canvas sandbox** inside the flagship card allowing live shape, color tint, and shader filter adjustments.
  - Deep architectural modal with challenge, highlights, and stack.
- **Command Palette (`Cmd+K` / `Ctrl+K`):**
  - Instant keyboard-accessible navigation menu to jump to sections, copy email/phone, open GitHub/LinkedIn, and toggle color themes.
- **Single Source of Truth Data Layer:**
  - All copy, stats, experience items, and projects are cleanly separated in `src/data/portfolio.ts`.

---

## 🛠️ Quickstart

### 1. Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Production Build
```bash
npm run build
```
Generates an optimized static bundle in `dist/`.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📝 Customizing Projects & Content

To update projects, experience, or links, simply edit:
```
src/data/portfolio.ts
```
All components update automatically with full TypeScript safety.
