import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.08_0.02_240/0.95)] backdrop-blur-md border-b border-card"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[oklch(0.75_0.18_200)] to-[oklch(0.55_0.22_290)] opacity-90" />
              <span className="relative text-white font-black text-lg leading-none">
                CE
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-foreground text-sm tracking-widest uppercase leading-tight">
                CREATIVE
              </span>
              <span className="text-cyan font-black text-sm tracking-widest uppercase leading-tight">
                EDGE
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                data-ocid={`nav.${link.label.toLowerCase().replace(" ", "-")}.link`}
                onClick={() => scrollTo(link.href)}
                className="text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-cyan transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex">
            <Button
              type="button"
              data-ocid="nav.get_quote.button"
              onClick={() => scrollTo("#contact")}
              variant="outline"
              className="rounded-full border-border text-foreground hover:border-cyan hover:text-cyan text-xs uppercase tracking-widest px-6"
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[oklch(0.10_0.02_240)] border-t border-card"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-cyan transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                variant="outline"
                className="rounded-full border-border text-foreground hover:border-cyan hover:text-cyan text-xs uppercase tracking-widest w-full mt-2"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
