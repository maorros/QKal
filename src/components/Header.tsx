import { useState } from "react";
import config from "../config/site";

const navLinks = [
  { href: "#how-it-works", label: "איך זה עובד" },
  { href: "#features", label: "יכולות" },
  { href: "#download", label: "הורדה" },
  { href: "#support", label: "תמיכה בפיתוח" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center h-16" dir="ltr">
        {/* Logo (far left) + Name */}
        <a href="#" className="flex items-center gap-0.5 no-underline">
          {config.icon && (
            <img
              src={config.icon}
              alt=""
              className="w-12 h-12 rounded-lg"
              width={48}
              height={48}
            />
          )}
          {config.logo ? (
            <img
              src={config.logo}
              alt={config.productName}
              className="h-8"
            />
          ) : (
            <span className="text-xl font-semibold text-brand-deep">
              {config.productName}
            </span>
          )}
        </a>

        {/* Spacer pushes nav to the right */}
        <div className="flex-1" />

        {/* Desktop nav (far right) */}
        <nav className="hidden md:flex gap-6" dir="rtl" aria-label="ניווט ראשי">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 hover:text-brand-turquoise transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger (right side) */}
        <button
          type="button"
          className="md:hidden p-2 text-gray-600 hover:text-brand-turquoise mr-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "סגור תפריט" : "פתח תפריט"}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          className="md:hidden border-t border-gray-100 bg-white px-4 pb-4"
          aria-label="ניווט ראשי"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-gray-600 hover:text-brand-turquoise no-underline"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
