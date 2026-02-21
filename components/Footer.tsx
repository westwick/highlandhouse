import Image from "next/image";
import { Instagram, Facebook, Music, Mail, ExternalLink } from "lucide-react";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: <Instagram size={20} /> },
  { label: "Facebook", href: "https://facebook.com", icon: <Facebook size={20} /> },
  { label: "TikTok", href: "https://tiktok.com", icon: <Music size={20} /> },
  { label: "Email", href: "mailto:hello@highlandhousecoffee.com", icon: <Mail size={20} /> },
];

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Find Us", href: "#find-us" },
  { label: "About", href: "#about" },
  { label: "Catering", href: "#catering" },
  { label: "Shop", href: "https://highland-house-coffee.myshopify.com/", external: true },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-section-alt">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Image
              src="/full-logo.jpg"
              alt="Highland House Coffee"
              width={160}
              height={53}
              className="rounded"
            />
            <p className="mt-4 text-sm leading-relaxed text-cream-muted">
              A taste of the Highlands in every cup. Handcrafted espresso and
              Scottish-inspired specials served from our mobile trailer.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-widest uppercase text-amber">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...("external" in link && link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1 text-sm text-cream-muted transition-colors hover:text-amber"
                  >
                    {link.label}
                    {"external" in link && link.external && (
                      <ExternalLink size={11} />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-widest uppercase text-amber">
              Follow the Herd
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-cream-muted transition-all hover:border-amber/50 hover:bg-amber/10 hover:text-amber"
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-cream-muted">
              Follow us for daily locations, seasonal specials, and the
              occasional highland cow meme.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-cream-muted/60">
          <p>
            &copy; {new Date().getFullYear()} Highland House Coffee. All rights
            reserved. Brewed with love in the Highlands spirit.
          </p>
        </div>
      </div>
    </footer>
  );
}
