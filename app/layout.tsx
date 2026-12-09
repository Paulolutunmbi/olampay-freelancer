import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://olampayvisasupport.com"),
  title: "Olampay Visa Support | EB1A, O1 and NIW profile building",
  description:
    "We help researchers, engineers, physicians and executives build and document real academic impact, recognition and visibility for EB1A, O1 and NIW petitions.",
  icons: { icon: "/logo.svg" },
  openGraph: { title: "Olampay Visa Support", url: "https://olampayvisasupport.com", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} scroll-smooth`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
