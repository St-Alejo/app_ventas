"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    src: "/images/1773597497097_image.png",
    alt: "Virgen de Guadalupe amigurumi con flores rosas",
    caption: "Virgen de Guadalupe",
    tall: true,
  },
  {
    id: 2,
    src: "/images/1773597522373_image.png",
    alt: "Pollito graduado con birrete negro",
    caption: "Pollito Graduado",
    tall: false,
  },
  {
    id: 3,
    src: "/images/1773597500094_image.png",
    alt: "Sagrado Corazón de Jesús amigurumi",
    caption: "Sagrado Corazón",
    tall: true,
  },
  {
    id: 4,
    src: "/images/1773597522373_image.png",
    alt: "Figura de crochet de graduación",
    caption: "Regalo de Graduación",
    tall: false,
  },
  {
    id: 5,
    src: "/images/1773597497097_image.png",
    alt: "Figura religiosa artesanal",
    caption: "Pieza Especial",
    tall: false,
  },
  {
    id: 6,
    src: "/images/1773597500094_image.png",
    alt: "Amigurumi de Jesús",
    caption: "Figura de Jesús",
    tall: true,
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selected, setSelected] = useState<(typeof galleryItems)[0] | null>(null);

  return (
    <section
      id="gallery"
      className="relative bg-gradient-to-b from-cream-50/50 to-white py-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-3"
          >
            Galería
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-yarn-brown mb-4"
          >
            Cada pieza,{" "}
            <span className="italic gradient-text">una historia</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-yarn-brown/60 text-lg max-w-lg mx-auto"
          >
            Un vistazo a algunas de nuestras creaciones más especiales.
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              className="masonry-item cursor-pointer group relative overflow-hidden rounded-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setSelected(item)}
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl ${
                  item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-yarn-brown/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Caption & zoom icon */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                  <div className="flex items-end justify-between">
                    <p className="font-serif text-white font-semibold text-sm">
                      {item.caption}
                    </p>
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-yarn-brown/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-yarn-brown/80 to-transparent">
                <p className="font-serif text-white text-xl font-bold">{selected.caption}</p>
                <p className="font-body text-white/70 text-sm mt-1">Hecho a mano con amor ❤️</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
