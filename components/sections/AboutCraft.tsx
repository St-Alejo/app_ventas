"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Scissors, Sparkles, Star } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Hecho con amor",
    description: "Cada punto es una caricia. Tejemos pensando en la persona que recibirá la pieza.",
    color: "from-blush-100 to-blush-200",
    iconColor: "text-blush-500",
  },
  {
    icon: Scissors,
    title: "Técnica artesanal",
    description: "Usamos técnicas de crochet tradicionales aprendidas de generación en generación.",
    color: "from-sage-50 to-sage-100",
    iconColor: "text-sage-600",
  },
  {
    icon: Sparkles,
    title: "Detalles únicos",
    description: "Desde los ojos de seguridad hasta el último puntito, cuidamos cada detalle.",
    color: "from-beige-100 to-beige-200",
    iconColor: "text-yarn-gold",
  },
  {
    icon: Star,
    title: "Piezas irrepetibles",
    description: "Ninguna figura es exactamente igual a otra. Cada una tiene su propia alma.",
    color: "from-terracotta/5 to-terracotta/10",
    iconColor: "text-terracotta",
  },
];

// Animated yarn SVG
function YarnSkein({
  color,
  x,
  y,
  size,
  delay,
}: {
  color: string;
  x: string;
  y: string;
  size: number;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg width={size} height={size * 0.75} viewBox="0 0 80 60" fill="none">
        <ellipse cx="40" cy="30" rx="35" ry="22" fill={color} opacity="0.15" />
        <ellipse cx="40" cy="30" rx="25" ry="15" fill={color} opacity="0.2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${15 + i * 12},${20 + (i % 2) * 20} C${20 + i * 12},${10 + (i % 3) * 15} ${30 + i * 8},${35 - (i % 2) * 10} ${40 + i * 5},${20 + (i % 3) * 8}`}
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.5"
          />
        ))}
      </svg>
    </motion.div>
  );
}

export default function AboutCraft() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-gradient-to-br from-cream-50 via-cream-100/60 to-blush-50/30 overflow-hidden"
    >
      {/* Floating skeins */}
      <YarnSkein color="#FFB5C8" x="2%" y="10%" size={80} delay={0} />
      <YarnSkein color="#D4A853" x="88%" y="5%" size={60} delay={1.5} />
      <YarnSkein color="#8FB78B" x="5%" y="75%" size={70} delay={2} />
      <YarnSkein color="#C9583A" x="90%" y="70%" size={65} delay={0.8} />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: story */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-body text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-3"
            >
              Nuestra historia
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl font-bold text-yarn-brown leading-tight mb-6"
            >
              El arte de{" "}
              <span className="italic text-terracotta">tejer</span>
              <br />
              con el alma
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 text-yarn-brown/65 font-body text-base leading-relaxed"
            >
              <p>
                Nació de unas manos inquietas y un corazón lleno de creatividad. Lo que
                empezó como un pasatiempo se convirtió en una vocación: crear figuras que
                transmiten ternura, fe y recuerdos.
              </p>
              <p>
                Cada pieza que sale de nuestras manos ha pasado por horas de dedicación,
                hilos cuidadosamente escogidos y el deseo genuino de que quien la reciba
                sienta ese calor especial de algo hecho a mano.
              </p>
              <p className="font-accent text-xl text-terracotta">
                &ldquo;Un hilo a la vez, tejemos amor.&rdquo;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {["Amigurumis", "Figuras religiosas", "Graduaciones", "Personalizados"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-white border border-beige-200 rounded-full font-body text-sm text-yarn-brown/80 shadow-soft hover:border-terracotta hover:text-terracotta transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Right: values grid */}
          <div className="grid grid-cols-2 gap-4">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                className={`p-6 rounded-3xl bg-gradient-to-br ${val.color} border border-white/60 hover:shadow-card transition-shadow duration-300 group`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <val.icon className={`w-5 h-5 ${val.iconColor}`} />
                </div>
                <h3 className="font-serif text-base font-bold text-yarn-brown mb-2">
                  {val.title}
                </h3>
                <p className="font-body text-xs text-yarn-brown/60 leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
