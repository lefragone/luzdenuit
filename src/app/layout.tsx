import type { Metadata } from "next";
import { Rouge_Script, Poiret_One } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageLoader from "@/components/PageLoader"; // Importa el loader
import Footer from "@/components/Footer";

const rougeScript = Rouge_Script({
  variable: "--font-rouge-script",
  subsets: ["latin"],
  weight: "400",
});

const poiretOne = Poiret_One({
  variable: "--font-poiret-one",
  subsets: ["latin"],
  weight: "400",
});

// ✅ Metadata debe estar aquí, fuera del componente
export const metadata: Metadata = {
  title: "Luz de nuit",
  description: "ilumina tu vida",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${rougeScript.variable} ${poiretOne.variable} antialiased`}>
        <PageLoader /> {/* Loader se mantiene aquí */}
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
