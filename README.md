# 📚 The Study Desk

A premium stationery e-commerce web application built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

![The Study Desk](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-eb4185?style=flat-square)

---

## ✨ Features

### 🛍️ Shopping Experience
- **100 stationery products** across 5 categories: Writing, Paper, Adhesives, Desk Accessories & Bottles
- **Real-time search** — filters the product grid instantly as you type
- **Sidebar filtering** — by category, price range (Under ₹100 / ₹100–₹500 / Above ₹500), and minimum star rating
- **Sort options** — Featured, Price Low→High, Price High→Low, Top Rated
- **Grid density toggle** — switch between 3-column and 4-column layouts

### 🛒 Cart System
- **Slide-out cart drawer** (full-width on mobile, 420 px on desktop)
- Add, remove, increment and decrement quantities
- **Bulk Buy discounts** — buy 5+ units of the same item and get 10% off automatically
- Live subtotal, shipping calculation (free over ₹500), and grand total

### 🎓 Student Features
- **Exam Season Essentials** — horizontal scroll section with 5 curated bundles (Exam Kit, Note-Taker, Desk Setup, Study Starter, Artist's Pack)
- **Product Detail Modal** — specifications, student-focused description, Frequently Bought Together suggestions
- **Student Tip** shown during delivery selection

### 💳 Checkout Flow
- 3-step process: Shipping → Delivery Method → Payment
- Form validation with inline error messages
- Mock UPI / QR code, Debit/Credit Card, and Cash on Delivery interfaces
- Order confirmation screen with animated checkmark and estimated delivery time

### 🎨 Design & UX
- Minimalist studio aesthetic — `#FDFDFD`, `#333333`, `#FACC15`, `#2563EB`
- **Inter** typeface via Google Fonts
- Staggered product card fade-in animations
- Skeleton loading screens on category/filter changes
- Hover lift effects on product cards
- Mobile-first responsive layout with floating **Filter & Sort** FAB on mobile
- **Demo Mode** toggle in the footer — auto-fills the checkout form with test data

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework & SSR |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations & transitions |
| Lucide React | Icons |
| next/image | Optimised lazy-loaded images |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Saswata777/the-study-desk.git
cd the-study-desk

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
the-study-desk/
├── app/
│   ├── checkout/          # Checkout page (3-step flow)
│   ├── globals.css        # Global styles & design tokens
│   ├── layout.tsx         # Root layout + context providers
│   └── page.tsx           # Homepage (product grid, filters)
├── components/
│   ├── CartDrawer.tsx     # Slide-out cart with quantity controls
│   ├── ExamEssentials.tsx # Horizontal scroll bundle section
│   ├── Footer.tsx         # 4-column footer with About the Dev
│   ├── Navbar.tsx         # Search bar, category dropdown, cart icon
│   ├── ProductCard.tsx    # Product card with stagger animation
│   ├── ProductModal.tsx   # Product detail modal
│   ├── Sidebar.tsx        # Filter panel (desktop + mobile overlay)
│   └── Toaster.tsx        # Toast notification system
├── context/
│   ├── CartContext.tsx    # Global cart state (useReducer)
│   ├── DemoContext.tsx    # Demo mode toggle state
│   └── ToastContext.tsx   # Toast notification context
└── lib/
    ├── products.ts        # 100 mock stationery products
    └── productMeta.ts     # Badges, specs, bulk-buy tiers
```

---

## 🧪 Demo Mode

Click the **Demo Mode** button in the footer to auto-fill the checkout form with test data for a quick end-to-end walkthrough without typing anything.

---

## 👨‍💻 About

Built by **Saswata Maitra** as a portfolio-grade e-commerce project demonstrating modern React patterns, accessible UI design, and responsive layouts.

- GitHub: [@Saswata777](https://github.com/Saswata777)
