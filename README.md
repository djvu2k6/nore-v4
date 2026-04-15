# NORE v4

A modern, highly animated portfolio and agency website built with Next.js 16, React 19, and Tailwind CSS. Designed with a focus on fluid user experiences, incorporating seamless page transitions, smooth scrolling, and custom interactions.

## 🌟 Key Features

- **High-Performance Animations:** Powered by [GSAP](https://gsap.com/) and [Framer Motion](https://www.framer.com/motion/) for complex, performant UI interactions.
- **Smooth Scrolling:** Integrated with [Lenis](https://lenis.studiofreight.com/) for a buttery smooth scrolling experience across all devices.
- **Custom Cursor & Interactions:** Tailored cursor logic and micro-interactions that elevate the feel of the site.
- **Modern Tech Stack:** Next.js App Router, React 19, and TypeScript for robust and scalable development.
- **Form Integration:** Contact forms powered effortlessly by [@formspree/react](https://formspree.io/).
- **Theming:** Custom color palettes (e.g., `bg-parchment`) and typography structured through Tailwind CSS.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/) 19 & [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [GSAP](https://gsap.com/), [Framer Motion](https://www.framer.com/motion/)
- **Scrolling Dynamics:** [Lenis](https://lenis.studiofreight.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Forms:** [Formspree](https://formspree.io/)

## 📂 Project Structure

```text
nore-v4/
├── app/                  # Next.js App Router pages and layout
│   ├── globals.css       # Global stylesheet including Tailwind directives
│   ├── layout.tsx        # Root layout with providers (SmoothScroll, Cursor, Navbar, etc.)
│   └── page.tsx          # Main landing page assembling UI sections
├── components/           # Reusable UI components
│   ├── CustomCursor.tsx  # Interactive custom cursor
│   ├── HeroSection.tsx   # Top banner/hero area
│   ├── LoadingScreen.tsx # Initial site load animation
│   ├── Navbar.tsx        # Site navigation
│   ├── Process.tsx       # "Our Process" section
│   ├── Projects.tsx      # Portfolio/Projects showcase
│   ├── Services.tsx      # Services offered
│   ├── SmoothScroll.tsx  # Lenis wrapper setup
│   └── TransitionSection.tsx # Animated transitional blocks 
├── public/               # Static assets (images, fonts, etc.)
├── tailwind.config.js    # Tailwind theme configuration
├── package.json          # Project dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🚀 Getting Started

First, ensure you have Node.js installed (v20+ recommended). Node package manager `npm` is used.

### Installation

Clone the repository and install the dependencies:

```bash
# Install dependencies
npm install
```

### Development Server

Run the development server locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The application supports hot-module-reloading.

## 📜 Scripts

- `npm run dev`: Starts the Next.js development server.
- `npm run build`: Compiles the application for production deployment.
- `npm run start`: Starts the production build server.
- `npm run lint`: Runs ESLint to check for code quality and errors.

## 🌐 Deployment

This project can be seamlessly deployed on [Vercel](https://vercel.com/), the native hosting platform for Next.js applications, guaranteeing out-of-the-box optimization.
