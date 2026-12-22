import type { Metadata } from "next";
import { Host_Grotesk, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });
const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-source-serif" });
// Hanya dipakai untuk kode di kain layar, jadi tidak perlu di-preload
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", preload: false });

export const metadata: Metadata = {
  title: "Codevela | Jasa Web & App Development",
  description: "Solusi IT & pemrograman profesional untuk bisnis dan akademik. Clean code, on-time delivery, komunikasi transparan.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${host.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
