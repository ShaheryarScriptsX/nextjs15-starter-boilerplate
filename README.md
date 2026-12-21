# ⚡ Next.js 15 Starter Boilerplate

**A ready-to-use Next.js 15 + TypeScript starter with authentication already wired up through Clerk.**

Clone it, add two Clerk keys, and you have sign-in, sign-out, a user menu and route protection before you write your first feature.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat&logo=clerk&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

---

## ✨ What's included

- **Next.js 15 App Router** with React 19 and Turbopack for fast local development
- **Clerk authentication**: `ClerkProvider` in the root layout, sign-in button, user menu, and separate views for signed-in and signed-out users
- **Middleware** (`src/middleware.ts`) that runs Clerk on every page and API route, ready for protected routes
- **TypeScript** in strict mode, **ESLint** (flat config) and **Tailwind CSS**
- A simple layout with header, main area and footer to build on

## 🚀 Getting started

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/ShaheryarScriptsX/nextjs15-starter-boilerplate.git
cd nextjs15-starter-boilerplate
npm install
```

Create a free app at [clerk.com](https://clerk.com), then add its keys to a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Start the dev server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

## 🧱 Project structure

```text
src/
  app/
    layout.tsx     Root layout: ClerkProvider, header with sign-in and user menu, footer
    page.tsx       Home page with signed-in and signed-out views
    globals.css    Tailwind base styles
  middleware.ts    Clerk middleware for pages and API routes
public/            Static assets
```

## 📜 Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the project |

---

Built by [Syed Muhammad Shaheryar](https://github.com/ShaheryarScriptsX) · [Portfolio](https://shaheryarportfolio-delta.vercel.app)
