import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Marketing ROI Calculator | Nodefy",
  description:
    "Bereken je verwachte marketing ROI met Nodefy. Ontdek hoeveel meer omzet en lagere kosten je kunt behalen.",
  openGraph: {
    title: "Marketing ROI Calculator | Nodefy",
    description:
      "Bereken je verwachte marketing ROI met Nodefy. Ontdek hoeveel meer omzet en lagere kosten je kunt behalen.",
    type: "website",
    url: "https://nodefy-roi-calculator.vercel.app",
    siteName: "Nodefy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing ROI Calculator | Nodefy",
    description:
      "Bereken je verwachte marketing ROI met Nodefy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${hanken.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
