import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DFMTECH | Soluções em Tecnologia",
  description:
    "Especialistas em manutenção de computadores, notebooks, montagem de PCs Gamer, redes Wi-Fi e suporte técnico.",
  keywords: [
    "computador",
    "notebook",
    "pc gamer",
    "wifi",
    "rede",
    "suporte",
    "DFMTECH",
  ],
  openGraph: {
    title: "DFMTECH",
    description: "Tecnologia que conecta, protege e acelera seu dia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}