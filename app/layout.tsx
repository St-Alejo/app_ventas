import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Hilitos con Amor | Amigurumi & Crochet Artesanal",
  description:
    "Figuras de crochet hechas a mano con amor. Amigurumis, vírgenes, figuras religiosas y muñecos personalizados.",
  keywords: "crochet, amigurumi, tejido, artesanal, hecho a mano, figuras religiosas",
  openGraph: {
    title: "Hilitos con Amor | Amigurumi Artesanal",
    description: "Creaciones únicas de crochet tejidas con amor y tradición",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Lato:wght@300;400;700&family=Dancing+Script:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
