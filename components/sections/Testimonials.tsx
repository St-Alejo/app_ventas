"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "María Alejandra",
    location: "Bogotá, Colombia",
    avatar: "MA",
    avatarColor: "from-blush-300 to-terracotta",
    stars: 5,
    text: "Pedí la Virgen de Guadalupe para regalarle a mi mamá en su cumpleaños y lloró de la emoción. Los detalles son increíbles, las florecitas rosas, el rosario... Definitivamente el regalo más especial que le he dado.",
    product: "Virgen de Guadalupe",
  },
  {
    id: 2,
    name: "Santiago Gómez",
    location: "Medellín, Colombia",
    avatar: "SG",
    avatarColor: "from-sage-300 to-sage-500",
    stars: 5,
    text: "Compré el pollito graduado para mi hija cuando terminó la universidad. Fue el regalo que más se le destacó en todo el día. Súper detallado, el birrete quedó perfecto. Lo recomiendo mucho.",
    product: "Pollito Graduado",
  },
  {
    id: 3,
    name: "Laura Cristina",
    location: "Cali, Colombia",
    avatar: "LC",
    avatarColor: "from-yarn-gold to-terracotta",
    stars: 5,
    text: "La figura de Jesús que pedí para la capilla de mi casa es preciosa. Se nota que cada punto fue tejido con mucho amor y dedicación. La calidad de los materiales es excelente.",
    product: "Sagrado Corazón de Jesús",
  },
  {
    id: 4,
    name: "Daniela Ruiz",
    location: "Barranquilla, Colombia",
    avatar: "DR",
    avatarColor: "from-blush-400 to-blush-600",
    stars: 5,
    text: "Me encantó el trato personalizado. Le expliqué lo que quería y lo ejecutaron perfectamente. La pieza llegó bien empacada y aún más hermosa de lo que esperaba. ¡Volveré a pedir!",
    product: "Pieza personalizada",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="relative bg-gradient-to-br from-yarn-brown/5 via-cream-50 to-blush-50/40 py-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Large decorative quote */}
      <div className="absolute top-12 left-8 opacity-[0.04] pointer-events-none select-none">
        <Quote className="w-64 h-64 text-terracotta" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-3"
          >
            Lo que dicen nuestros clientes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-yarn-brown"
          >
            Palabras que{" "}
            <span className="italic gradient-text">calientan</span>
          </motion.h2>
        </div>

        {/* Main testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-card"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-8">
                <Quote className="w-10 h-10 text-blush-100 fill-blush-100" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yarn-gold fill-yarn-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="font-serif text-xl sm:text-2xl text-yarn-brown/80 leading-relaxed italic mb-8">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].avatarColor} flex items-center justify-center text-white font-body font-bold text-sm`}
                >
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="font-body font-bold text-yarn-brown">
                    {testimonials[current].name}
                  </p>
                  <p className="font-body text-sm text-yarn-brown/50">
                    {testimonials[current].location} · {testimonials[current].product}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center hover:shadow-warm hover:bg-blush-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5 text-yarn-brown" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2.5 bg-terracotta"
                      : "w-2.5 h-2.5 bg-beige-300 hover:bg-beige-400"
                  }`}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center hover:shadow-warm hover:bg-blush-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5 text-yarn-brown" />
            </motion.button>
          </div>
        </motion.div>

        {/* Mini testimonials row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => setCurrent(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className={`p-4 rounded-2xl text-left transition-all duration-300 ${
                i === current
                  ? "bg-terracotta text-white shadow-warm"
                  : "bg-white/60 hover:bg-white hover:shadow-soft"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    i === current ? "bg-white/30" : `bg-gradient-to-br ${t.avatarColor}`
                  }`}
                >
                  {t.avatar}
                </div>
                <span
                  className={`font-body text-xs font-bold ${
                    i === current ? "text-white" : "text-yarn-brown"
                  }`}
                >
                  {t.name.split(" ")[0]}
                </span>
              </div>
              <p
                className={`font-body text-xs line-clamp-2 ${
                  i === current ? "text-white/80" : "text-yarn-brown/60"
                }`}
              >
                {t.text.substring(0, 60)}...
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
