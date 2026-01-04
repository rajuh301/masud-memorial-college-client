"use client";
import { useState } from "react";
import Link from "next/link";

import { useUser } from "@/src/contex/user.provider";
import { ThemeSwitch } from "@/src/components/UI/theme-switch";

export const Navbar = () => {
  const { user } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // 🔹 College Website Navigation Items
  const navItems = [
    { href: "/", label: "হোম" },
    { href: "/about", label: "কলেজ সম্পর্কে" },
    { href: "/departments", label: "ডিপার্টমেন্ট" },
    { href: "/results", label: "রেজাল্ট" },
    { href: "/notice", label: "নোটিশ" },
    { href: "/contact", label: "যোগাযোগ" },
  ];

  return (
    <nav className="w-full bg-white dark:bg-slate-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / College Name */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-pink-600 dark:text-pink-400">
              ABC College
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-pink-100 dark:hover:bg-slate-700 transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              <ThemeSwitch />

              {user ? (
                <Link
                  href="/dashboard"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-pink-600 text-white hover:bg-pink-700"
                >
                  ড্যাশবোর্ড
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-pink-600 text-white hover:bg-pink-700"
                >
                  লগইন
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeSwitch />
            <button
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-pink-500 hover:text-white transition-colors"
            >
              <span className="sr-only">মেনু</span>
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
        <div className="px-3 pt-3 pb-4 space-y-1 bg-white dark:bg-slate-800 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={toggleMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-pink-100 dark:hover:bg-slate-700"
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
            {user ? (
              <Link
                href="/dashboard"
                onClick={toggleMenu}
                className="block w-full text-center px-4 py-2 rounded-md text-base font-medium bg-pink-600 text-white hover:bg-pink-700"
              >
                ড্যাশবোর্ড
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={toggleMenu}
                className="block w-full text-center px-4 py-2 rounded-md text-base font-medium bg-pink-600 text-white hover:bg-pink-700"
              >
                লগইন
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
