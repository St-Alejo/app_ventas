"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Heart, Star, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Virgen de Guadalupe",
    category: "Figura Religiosa",
    description: "Tejida con hilos finos, flores rosas y rosario de metal. Un símbolo de fe y amor.",
    image: "/images/1773597497097_image.png",
    badge: "Más amada",
    badgeColor: "bg-blush-200 text-blush-600",
    stars: 5,
    price: "Personalizada",
  },
  {
    id: 2,
    name: "Sagrado Corazón de Jesús",
    category: "Figura Religiosa",
    description: "Figura grande con detalles bordados, corona de espinas y vestimenta en rojo y blanco.",
    image: "/images/1773597500094_image.png",
    badge: "Especial",
    badgeColor: "bg-sage-100 text-sage-600",
    stars: 5,
    price: "Personalizada",
  },
  {
    id: 3,
    name: "Pollito Graduado",
    category: "Graduación",
    description: "Adorable pollito amarillo con birrete negro y borla roja. El regalo ideal para graduados.",
    image: "/images/1773597522373_image.png",
    badge: "Trending",
    badgeColor: "bg-beige-200 text-yarn-brown",
    stars: 5,
    price: "Personalizada",
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="product-card group"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[4/5] bg-cream-100 rounded-t-3xl">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-yarn-brown/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge */}
        <div
          className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-body font-bold ${product.badgeColor}`}
        >
          {product.badge}
        </div>

        {/* Wishlist */}
        <motion.button
          className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-blush-100"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Añadir a favoritos"
        >
          <Heart className="w-4 h-4 text-terracotta" />
        </motion.button>

        {/* View button on hover */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <a
            href="#cta"
            className="flex items-center justify-center gap-2 w-full py-3 bg-white/95 backdrop-blur-sm text-yarn-brown text-sm font-body font-semibold rounded-2xl hover:bg-terracotta hover:text-white transition-colors duration-300"
          >
            <Eye className="w-4 h-4" />
            Ver detalles
          </a>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <p className="font-body text-xs text-terracotta/80 uppercase tracking-wider font-semibold mb-1">
          {product.category}
        </p>
        <h3 className="font-serif text-xl font-bold text-yarn-brown mb-2 leading-tight">
          {product.name}
        </h3>
        <p className="font-body text-sm text-yarn-brown/60 leading-relaxed mb-4">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          {/* Stars */}
          <div className="flex items-center gap-1">
            {[...Array(product.stars)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 text-yarn-gold fill-yarn-gold" />
            ))}
          </div>
          <span className="font-accent text-sm text-terracotta font-semibold">
            {product.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="products" className="relative bg-white py-24 px-4 sm:px-8 lg:px-16">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blush-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage-50/40 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mb-3"
          >
            Nuestras creaciones
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-yarn-brown mb-4"
          >
            Piezas que{" "}
            <span className="italic gradient-text">enamoran</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-yarn-brown/60 max-w-xl mx-auto text-lg"
          >
            Cada figura lleva horas de dedicación, hilos seleccionados y el amor de
            quien la teje pensando en ti.
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={titleInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-6 mx-auto w-24 h-0.5 bg-gradient-to-r from-blush-300 to-terracotta rounded-full"
          />
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a href="#cta" className="btn-secondary">
            <Heart className="w-4 h-4" />
            Solicitar pieza personalizada
          </a>
        </motion.div>
      </div>
    </section>
  );
}
