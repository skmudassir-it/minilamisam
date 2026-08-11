import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://minilamisam.amsitservices.com"),
  title: {
    default: "minilamisam — Architectural & MEP Solutions in Revit",
    template: "%s | minilamisam",
  },
  description:
    "minilamisam delivers architectural design and MEP engineering services built on Revit — coordinated BIM, clash-free delivery, and the perfect collaboration between owners, architects and builders.",
  openGraph: {
    title: "minilamisam — Architectural & MEP Solutions",
    description:
      "Architectural design and MEP engineering delivered through coordinated Revit models. Perfect solutions for owners, architects and builders.",
    type: "website",
    url: "https://minilamisam.amsitservices.com",
    images: [{ url: "/images/hero.jpg", width: 1200, height: 675, alt: "minilamisam architectural design" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
