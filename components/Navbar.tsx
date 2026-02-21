"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ExternalLink } from "lucide-react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Find Us", href: "#find-us" },
  { label: "About", href: "#about" },
  { label: "Catering", href: "#catering" },
  {
    label: "Merch",
    href: "https://highland-house-coffee.myshopify.com/",
    external: true,
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/cow-only.jpg"
            alt="Highland House Coffee"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <span className="font-heading text-lg font-bold tracking-wide text-cream">
            Highland House Coffee
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...("external" in link && link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1 text-sm font-medium tracking-wide text-cream-muted transition-colors hover:text-amber"
            >
              {link.label}
              {"external" in link && link.external && (
                <ExternalLink size={12} />
              )}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-cream md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full bg-background/98 backdrop-blur-md md:hidden">
          <div className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                {...("external" in link && link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex items-center gap-1.5 text-lg font-medium tracking-wide text-cream-muted transition-colors hover:text-amber"
              >
                {link.label}
                {"external" in link && link.external && (
                  <ExternalLink size={14} />
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
