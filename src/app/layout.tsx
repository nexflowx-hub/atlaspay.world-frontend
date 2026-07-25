import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AtlasPAY.World — Infraestrutura global de pagamentos",
    template: "%s — AtlasPAY.World",
  },
  description:
    "Uma integração para aceitar, encaminhar, conciliar e movimentar pagamentos globais.",
  metadataBase: new URL("https://atlaspay.world"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={`${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
