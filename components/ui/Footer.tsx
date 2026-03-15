"use client";

import { motion } from "framer-motion";
import { Heart, Instagram, MessageCircle, Mail, ArrowUp } from "lucide-react";

const footerLinks = {
  productos: [
    { label: "Figuras religiosas", href: "#products" },
    { label: "Amigurumis", href: "#products" },
    { label: "Graduaciones", href: "#products" },
    { label: "Personalizados", href: "#cta" },
  ],
  info: [
    { label: "Nuestra historia", href: "#about" },
    { label: "Proceso artesanal", href: "#process" },
    { label: "Galería", href: "#gallery" },
    { label: "Testimonios", href: "#testimonials" },
  ],
};

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/hilitosconamor",
    color: "hover:bg-gradient-to-br hover:from-purple-400 hover:to-pink-500",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/573001234567",
    color: "hover:bg-green-500",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:hola@hilitosconamor.co",
    color: "hover:bg-terracotta",
  },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-yarn-brown text-white overflow-hidden">
      {/* Wave top */}
      <div className="wavy-divider">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ transform: "rotate(180deg)" }}>
          <path
            d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z"
            fill="#8B5E3C"
          />
        </svg>
      </div>

      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-300 to-terracotta flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <p className="font-accent text-2xl font-bold leading-tight text-white">
                  Hilitos con Amor
                </p>
                <p className="font-body text-[10px] text-white/50 tracking-[0.15em] uppercase">
                  amigurumi artesanal
                </p>
              </div>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Figuras de crochet hechas a mano en Colombia. Cada pieza tejida con amor,
              paciencia y el deseo de llevar alegría a quien la recibe.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:text-white hover:scale-110`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">Productos</h4>
            <ul className="space-y-2.5">
              {footerLinks.productos.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/55 hover:text-blush-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">Información</h4>
            <ul className="space-y-2.5">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/55 hover:text-blush-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact mini */}
            <div className="mt-6 space-y-2">
              <h4 className="font-serif text-base font-bold text-white mb-3">Contacto</h4>
              <a
                href="https://wa.me/573001234567"
                className="flex items-center gap-2 font-body text-sm text-white/55 hover:text-green-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/hilitosconamor"
                className="flex items-center gap-2 font-body text-sm text-white/55 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @hilitosconamor
              </a>
              <a
                href="mailto:hola@hilitosconamor.co"
                className="flex items-center gap-2 font-body text-sm text-white/55 hover:text-blush-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
                hola@hilitosconamor.co
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 sm:px-8 lg:px-16 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40 text-center sm:text-left">
            © {new Date().getFullYear()} Hilitos con Amor. Todos los derechos reservados.
            Hecho con{" "}
            <Heart className="w-3 h-3 inline text-blush-400 fill-blush-400" /> en Colombia.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 font-body text-xs text-white/40 hover:text-white transition-colors group"
            aria-label="Volver arriba"
          >
            <span>Volver arriba</span>
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-terracotta transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
