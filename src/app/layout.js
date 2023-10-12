"use client";
import "./globals.css";
import { Inter, Cinzel, Poppins, Tangerine } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-cinzel",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "400", "500", "700"],
  variable: "--font-poppins",
});
const tangerine = Tangerine({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-tangerine",
});

export const metadata = {
  title: "Mariana Philip - Event Planner",
  description:
    "Marian Philip es tu event planner por excelencia. Casamientos, bodas de destino, eventos corporativos, eventos para niños, cumpleaños y más.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${inter.className} ${cinzel.variable} ${tangerine.variable} ${poppins.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
