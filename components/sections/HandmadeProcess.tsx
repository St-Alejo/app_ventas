"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, Scissors, Eye, Gift } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Diseño",
    description:
      "Imaginamos la figura, seleccionamos colores y elegimos los hilos perfectos para darle vida a la idea.",
    detail: "Bocetos y planificación de colores",
    color: "from-yarn-gold/20 to-yarn-gold/5",
    iconBg: "bg-yarn-gold/20",
    iconColor: "text-yarn-gold",
    lineColor: "bg-yarn-gold",
  },
  {
    number: "02",
    icon: Scissors,
    title: "Tejido",
    description:
      "Punto a punto, con la técnica amigurumi, damos forma a cada parte con concentración y amor.",
    detail: "Técnica amigurumi",
    color: "from-blush-100 to-blush-50",
    iconBg: "bg-blush-200",
    iconColor: "text-blush-600",
    lineColor: "bg-blush-300",
  },
  {
    number: "03",
    icon: Eye,
    title: "Detalles",
    description:
      "Ojos de seguridad, bordados, accesorios y acabados que hacen única a cada pieza.",
    detail: "Acabados y personalización",
    color: "from-sage-50 to-sage-100/50",
    iconBg: "bg-sage-100",
    iconColor: "text-sage-600",
    lineColor: "bg-sage-400",
  },
  {
    number: "04",
    icon: Gift,
    title: "¡Lista!",
    description:
      "Empacada con cuidado, lista para llevar alegría a su nuevo hogar y corazón.",
    detail: "Empaque especial incluido",
    color: "from-terracotta/10 to-terracotta/5",
    iconBg: "bg-terracotta/15",
    iconColor: "text-terracotta",
    lineColor: "bg-terracotta",
  },
];

export default function HandmadeProcess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
      className="relative bg-white py-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(255,181,200,0.06),transparent)]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-3"
          >
            El proceso
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-yarn-brown mb-4"
          >
            De un hilo a una{" "}
            <span className="italic gradient-text">obra de arte</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-yarn-brown/60 text-lg max-w-lg mx-auto"
          >
            Descubre el cuidadoso proceso que hay detrás de cada figura tejida.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-yarn-gold via-blush-300 via-sage-300 to-terracotta opacity-30 mx-32" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                {/* Card */}
                <div
                  className={`relative p-6 rounded-3xl bg-gradient-to-br ${step.color} border border-white transition-all duration-500 hover:shadow-card hover:-translate-y-1`}
                >
                  {/* Number */}
                  <span className="font-serif text-5xl font-bold text-yarn-brown/8 absolute top-4 right-5 select-none">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <motion.div
                    className={`relative w-14 h-14 rounded-2xl ${step.iconBg} flex items-center justify-center mb-6`}
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  >
                    <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                  </motion.div>

                  <h3 className="font-serif text-xl font-bold text-yarn-brown mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-yarn-brown/65 leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Detail chip */}
                  <span
                    className={`inline-block px-3 py-1 text-xs font-body font-semibold rounded-full ${step.iconBg} ${step.iconColor}`}
                  >
                    {step.detail}
                  </span>

                  {/* Animated dot */}
                  <motion.div
                    className={`absolute top-4 left-4 w-2 h-2 rounded-full ${step.lineColor}`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                </div>

                {/* Arrow between steps (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-4 top-16 z-10 items-center justify-center">
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    >
                      <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                        <path
                          d="M1 1L7 7L1 13"
                          stroke="#DDD0AE"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
