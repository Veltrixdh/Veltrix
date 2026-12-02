import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Veltrix | Desarrollo de software a medida",
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Veltrix",
    title: "Veltrix | Desarrollo de software a medida",
    description: "Apps, plataformas e IA que escalan a la velocidad de tu ambición.",
  },
};

export const viewport: Viewport = {
  themeColor: "#030504",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
