"use client";

import { useRef, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";

const YarnBall3D = dynamic(() => import("@/components/ui/YarnBall3D"), {
  ssr: false,
  loading: () => (
    <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blush-200 to-terracotta/20 animate-pulse-soft" />
  ),
});

// Floating flower SVG
function FloatingFlower({
  x,
  y,
  size,
  color,
  delay,
}: {
  x: string;
  y: string;
  size: number;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{
        y: [0, -15, 0],
        rotate: [0, 10, -10, 0],
        opacity: [0.5, 0.9, 0.5],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx={20 + 8 * Math.cos((angle * Math.PI) / 180)}
            cy={20 + 8 * Math.sin((angle * Math.PI) / 180)}
            rx="6"
            ry="4"
            fill={color}
            opacity="0.85"
            transform={`rotate(${angle} ${20 + 8 * Math.cos((angle * Math.PI) / 180)} ${
              20 + 8 * Math.sin((angle * Math.PI) / 180)
            })`}
          />
        ))}
        <circle cx="20" cy="20" r="5" fill={color} opacity="1" />
      </svg>
    </motion.div>
  );
}

function FloatingThread({
  x,
  y,
  color,
  delay,
}: {
  x: string;
  y: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -25, 0], rotate: [-5, 5, -5] }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg width="60" height="120" viewBox="0 0 60 120" fill="none">
        <path
          d="M30,10 C20,30 40,50 30,70 C20,90 40,110 30,120"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M20,0 C30,20 10,40 20,60 C30,80 10,100 20,110"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.25"
        />
      </svg>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream-100 via-cream-50 to-blush-50/30"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 dot-bg opacity-30"
        style={{ backgroundSize: "32px 32px" }}
      />

      {/* Warm radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(255,181,200,0.18),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_80%,rgba(201,88,58,0.06),transparent)]" />

      {/* Floating decorations */}
      <FloatingFlower x="5%" y="15%" size={32} color="#FFB5C8" delay={0} />
      <FloatingFlower x="90%" y="10%" size={28} color="#F0A0B4" delay={1.5} />
      <FloatingFlower x="8%" y="70%" size={40} color="#FFCCD8" delay={0.8} />
      <FloatingFlower x="85%" y="65%" size={36} color="#FFB5C8" delay={2.2} />
      <FloatingFlower x="50%" y="88%" size={24} color="#E8748A" delay={1.1} />
      <FloatingFlower x="20%" y="5%" size={20} color="#DDD0AE" delay={3} />
      <FloatingFlower x="75%" y="40%" size={22} color="#FFCCD8" delay={1.8} />

      <FloatingThread x="3%" y="20%" color="#8B5E3C" delay={0} />
      <FloatingThread x="92%" y="30%" color="#C9583A" delay={1} />
      <FloatingThread x="15%" y="55%" color="#D4A853" delay={2} />
      <FloatingThread x="80%" y="55%" color="#E8748A" delay={0.5} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center min-h-screen pt-24 pb-16">
        {/* Left: Text */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush-100/80 border border-blush-200 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-terracotta" />
            <span className="font-body text-xs text-terracotta font-semibold tracking-wider uppercase">
              Hecho a mano con amor
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-yarn-brown leading-[1.05] mb-6"
          >
            Creaciones{" "}
            <span className="italic gradient-text">únicas</span>
            <br />
            tejidas con{" "}
            <span className="font-accent text-terracotta">corazón</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg text-yarn-brown/65 leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
          >
            Cada amigurumi, cada figura religiosa, cada muñeco graduado nace de nuestras
            manos y lleva en cada punto el calor de una tradición que se hereda con amor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a href="#products" className="btn-primary text-base shadow-warm">
              <Sparkles className="w-4 h-4" />
              Ver creaciones
            </a>
            <a href="#about" className="btn-secondary text-base">
              Nuestra historia
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex items-center gap-8 mt-14 justify-center lg:justify-start"
          >
            {[
              { num: "500+", label: "Piezas creadas" },
              { num: "100%", label: "Hecho a mano" },
              { num: "❤️", label: "Con amor" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-2xl font-bold text-terracotta">{stat.num}</p>
                <p className="font-body text-xs text-yarn-brown/60 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Yarn Ball */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center relative"
        >
          {/* Decorative ring */}
          <motion.div
            className="absolute w-80 h-80 rounded-full border-2 border-dashed border-blush-200"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full border border-beige-200/50"
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          />

          {/* 3D canvas */}
          <div className="w-72 h-72 relative z-10">
            <YarnBall3D />
          </div>

          {/* Floating mini product previews */}
          <motion.div
            className="absolute -left-4 top-1/4 bg-white rounded-2xl p-3 shadow-card"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="font-accent text-sm text-terracotta">Virgen María</p>
            <p className="font-body text-xs text-yarn-brown/60">Tejida con amor</p>
          </motion.div>

          <motion.div
            className="absolute -right-4 bottom-1/4 bg-white rounded-2xl p-3 shadow-card"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <p className="font-accent text-sm text-terracotta">Amigurumis</p>
            <p className="font-body text-xs text-yarn-brown/60">Únicos & especiales</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-body text-xs text-yarn-brown/40 tracking-widest uppercase">
          Descubrir
        </span>
        <ArrowDown className="w-4 h-4 text-yarn-brown/40" />
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 wavy-divider">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path
            d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
