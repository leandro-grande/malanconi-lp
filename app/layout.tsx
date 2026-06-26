import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Studio Malanconi | Fisioterapia e Pilates em Guarulhos",
  description:
    "Fisioterapia, Pilates Clínico e Pilates Avançado em Guarulhos com avaliação individual e acompanhamento próximo.",
  icons: {
    icon: "/logo.jpg",
  },
  openGraph: {
    title: "Studio Malanconi",
    description:
      "Fisioterapia e Pilates Clínico & Avançado em Guarulhos.",
    images: ["/studio.png"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${hanken.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
