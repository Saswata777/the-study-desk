"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import { CATEGORIES, Category } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: Category | "All";
  setSelectedCategory: (c: Category | "All") => void;
}

export default function Navbar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}: NavbarProps) {
  const { totalCount } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allCategories: (Category | "All")[] = ["All", ...CATEGORIES];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FDFDFD] border-b border-gray-100 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-6">
          {/* Top bar */}
          <div className="flex items-center gap-3 h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookOpen size={16} className="text-white" />
              </div>
              <span className="text-[#333333] font-bold text-lg tracking-tight hidden sm:block">
                The Study Desk
              </span>
            </Link>

            {/* Search bar */}
            <div className="flex-1 mx-2 lg:mx-6">
              <div className="flex rounded-xl border border-gray-200 overflow-hidden focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 transition-all">
                {/* Category dropdown inside search */}
                <div className="relative hidden md:block" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-50 border-r border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors whitespace-nowrap"
                  >
                    {selectedCategory}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-50">
                      {allCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            selectedCategory === cat
                              ? "bg-[#EFF6FF] text-[#2563EB] font-medium"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 items-center">
                  <Search size={16} className="ml-3 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for pens, notebooks..."
                    className="flex-1 px-3 py-2.5 text-sm bg-transparent outline-none text-[#333333] placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="mr-2 p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right side */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="#"
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-[#EFF6FF]"
              >
                Help
              </Link>
            </nav>

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-colors"
              aria-label="Open cart"
            >
              <ShoppingCart size={20} className="text-[#333333]" />
              {totalCount > 0 && (
                <span className="badge-pulse absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalCount > 99 ? "99+" : totalCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-gray-100">
              <div className="flex flex-wrap gap-2 mb-3">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === cat
                        ? "bg-[#2563EB] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <Link
                href="#"
                className="block px-3 py-2 text-sm text-gray-700 hover:text-[#2563EB] transition-colors"
              >
                Help
              </Link>
            </div>
          )}
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
