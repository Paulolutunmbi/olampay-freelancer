import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://olampayvisasupport.com"),
  title: "Olampay Visa Support | EB1A, O1 and NIW profile building",
  description:
    "We help researchers, engineers, physicians and executives build and document real academic impact, recognition and visibility for EB1A, O1 and NIW petitions.",
  openGraph: { title: "Olampay Visa Support", url: "https://olampayvisasupport.com", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} scroll-smooth`}>
      <body style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
