"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, MessageCircle, Instagram, Send } from "lucide-react";

function FloatingPetal({
  x, y, size, color, delay, rotate,
}: {
  x: string; y: string; size: number; color: string; delay: number; rotate: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -20, 0], rotate: [rotate, rotate + 15, rotate], opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
        <ellipse cx="15" cy="15" rx="8" ry="12" fill={color} opacity="0.6" transform={`rotate(${rotate} 15 15)`} />
      </svg>
    </motion.div>
  );
}

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="cta"
      className="relative overflow-hidden py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(135deg, #8B5E3C 0%, #C9583A 40%, #E8748A 70%, #D4A853 100%)",
      }}
    >
      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating petals */}
      <FloatingPetal x="5%" y="10%" size={40} color="#FFB5C8" delay={0} rotate={20} />
      <FloatingPetal x="90%" y="15%" size={32} color="#FFF9ED" delay={1.2} rotate={45} />
      <FloatingPetal x="10%" y="75%" size={36} color="#FFE4B8" delay={0.8} rotate={-30} />
      <FloatingPetal x="85%" y="70%" size={28} color="#FFCCD8" delay={2} rotate={60} />
      <FloatingPetal x="50%" y="5%" size={24} color="#FFF9ED" delay={1.5} rotate={10} />
      <FloatingPetal x="30%" y="85%" size={30} color="#FFB5C8" delay={0.4} rotate={-15} />
      <FloatingPetal x="70%" y="85%" size={26} color="#FFE4B8" delay={1.8} rotate={35} />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(255,255,255,0.08),transparent)]" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Heart icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
          >
            <Heart className="w-9 h-9 text-white fill-white" />
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          Lleva a casa una{" "}
          <span className="font-accent italic">obra de arte</span>
          <br />
          hecha a mano
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body text-white/75 text-lg sm:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Cada figura es única e irrepetible. Cuéntanos qué tienes en mente y 
          juntos crearemos algo especial hecho con amor, dedicación y los mejores hilos.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <motion.a
            href="https://wa.me/573001234567?text=Hola!%20Me%20interesa%20pedir%20una%20figura%20de%20crochet"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-terracotta font-body font-bold text-lg rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle className="w-5 h-5" />
            Pedir por WhatsApp
          </motion.a>

          <motion.a
            href="https://instagram.com/hilitosconamor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/15 backdrop-blur-sm text-white border-2 border-white/40 font-body font-bold text-lg rounded-full transition-all duration-300 hover:bg-white/25 hover:-translate-y-1"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Instagram className="w-5 h-5" />
            Ver en Instagram
          </motion.a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {[
            { label: "Envíos a toda Colombia", icon: "📦" },
            { label: "100% hecho a mano", icon: "🧶" },
            { label: "Personalización total", icon: "✨" },
            { label: "Pago seguro", icon: "🔒" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2">
              <span className="text-lg">{badge.icon}</span>
              <span className="font-body text-sm text-white/70 font-medium">
                {badge.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
