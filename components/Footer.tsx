"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Globe, ExternalLink, Code2, Zap, FlaskConical } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

const SHOP_LINKS = [
  "All Products", "Writing", "Paper & Notebooks",
  "Adhesives", "Desk Accessories", "Bottles",
  "New Arrivals", "Best Sellers",
];
const SUPPORT_LINKS = [
  "FAQ", "Shipping & Returns", "Track Your Order",
  "Contact Us", "Size Guide", "Gift Cards",
];

export default function Footer() {
  const { isDemoMode, toggleDemoMode } = useDemo();

  return (
    <footer className="bg-[#333333] text-white mt-16" role="contentinfo">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-6 py-14">

        {/* Demo Mode Banner */}
        {isDemoMode && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-5 py-3 bg-[#FACC15]/20 border border-[#FACC15]/40 rounded-xl mb-8"
          >
            <FlaskConical size={15} className="text-[#FACC15] shrink-0" />
            <p className="text-sm text-[#FACC15] font-semibold">
              Demo Mode is ON — checkout form will auto-fill with test data.
            </p>
          </motion.div>
        )}

        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center" aria-hidden="true">
                <BookOpen size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg">The Study Desk</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Premium stationery for thinkers, creators, and learners. Curated
              for those who appreciate the craft of writing.
            </p>
            <div className="flex gap-3" role="list" aria-label="Social links">
              {[
                { Icon: Globe,         href: "#",                                label: "Website" },
                { Icon: ExternalLink,  href: "https://github.com/saswatamaitra", label: "GitHub" },
                { Icon: ExternalLink,  href: "#",                                label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  role="listitem"
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#2563EB] transition-colors"
                >
                  <Icon size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <nav aria-label="Shop links">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-gray-300 hover:text-white transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Customer Service */}
          <nav aria-label="Customer service links">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2.5">
              {SUPPORT_LINKS.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-gray-300 hover:text-white transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* About the Dev */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
              About the Dev
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-violet-600 flex items-center justify-center shrink-0 font-bold text-sm">
                  SM
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Saswata Maitra</p>
                  <p className="text-xs text-gray-400">Full-Stack Developer</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Built with Next.js 15, Tailwind CSS, Framer Motion, and TypeScript.
                A portfolio-grade e-commerce project demonstrating modern React patterns,
                accessible UI, and responsive design.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js", "TypeScript", "Tailwind", "Framer Motion"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-white/10 rounded-md text-[11px] font-medium text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="https://github.com/saswatamaitra"
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-blue-400 transition-colors font-semibold mt-1"
                aria-label="View source code on GitHub"
              >
                <Code2 size={12} aria-hidden="true" />
                View Source Code →
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter strip */}
        <div className="bg-white/5 rounded-2xl p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <p className="font-semibold text-white">Stay in the loop</p>
            <p className="text-sm text-gray-400 mt-0.5">
              New products, restocks, and creative inspiration — straight to your inbox.
            </p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-56 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 text-sm outline-none focus:border-[#2563EB] transition-colors"
              aria-label="Email address for newsletter"
            />
            <button
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} The Study Desk — Built by Saswata Maitra
          </p>

          {/* Demo Mode Toggle */}
          <motion.button
            onClick={toggleDemoMode}
            whileTap={{ scale: 0.96 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              isDemoMode
                ? "bg-[#FACC15]/20 border border-[#FACC15]/60 text-[#FACC15]"
                : "bg-white/10 border border-white/10 text-gray-400 hover:text-white hover:bg-white/15"
            }`}
            aria-label={isDemoMode ? "Disable demo mode" : "Enable demo mode — auto-fills checkout form"}
            title="Toggles Demo Mode which auto-fills the checkout form with test data for quick review"
          >
            <FlaskConical size={12} aria-hidden="true" />
            {isDemoMode ? "Demo Mode: ON" : "Demo Mode"}
            <Zap size={10} aria-hidden="true" />
          </motion.button>

          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Preferences"].map((l) => (
              <Link
                key={l}
                href="#"
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
