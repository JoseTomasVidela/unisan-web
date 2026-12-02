import type { Metadata } from "next";
import "./globals.css";
import "./seven-solutions.css";

export const metadata: Metadata = {
  title: { default: "Arriendo de Baños Químicos y Gestión de Residuos | UNISAN", template: "%s | UNISAN" },
  description: "Arriendo de baños químicos para empresas, construcción, minería y eventos, junto con soluciones ambientales y gestión de residuos de UNISAN.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
