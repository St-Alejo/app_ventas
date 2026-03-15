"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Productos", href: "#products" },
  { label: "Nuestra Historia", href: "#about" },
  { label: "Proceso", href: "#process" },
  { label: "Galería", href: "#gallery" },
  { label: "Contacto", href: "#cta" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream-50/95 backdrop-blur-md shadow-soft py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blush-300 to-terracotta flex items-center justify-center shadow-soft">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <div className="leading-none">
              <p className="font-accent text-xl text-terracotta font-bold leading-tight">
                Hilitos
              </p>
              <p className="font-body text-[10px] text-yarn-brown/70 tracking-[0.15em] uppercase">
                con amor
              </p>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
              >
                <a
                  href={link.href}
                  className="font-body text-sm text-yarn-brown/80 hover:text-terracotta transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-terracotta rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.a
            href="#cta"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta text-white text-sm font-body font-semibold rounded-full shadow-warm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            Pedir ahora
          </motion.a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl text-yarn-brown hover:bg-blush-100 transition-colors"
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-4 right-4 z-40 bg-cream-50/98 backdrop-blur-xl rounded-2xl shadow-warm border border-beige-200 p-6"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-body text-yarn-brown hover:text-terracotta transition-colors py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-beige-200">
                <a
                  href="#cta"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full justify-center text-sm"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  Pedir ahora
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
