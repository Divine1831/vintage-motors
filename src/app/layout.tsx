import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ShowroomProvider } from "@/context/ShowroomContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ViewingModal } from "@/components/ViewingModal";
import { CarFinderModal } from "@/components/CarFinderModal";
import { SearchModal } from "@/components/SearchModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Vintage Luxury Motors | Exceptional Cars. A Better Way To Buy",
  description:
    "Nigeria's premier automotive showroom in Victoria Island, Lagos. Verified foreign-used and brand new luxury cars from Mercedes-Benz, Lexus, Range Rover, Porsche, Toyota, and BMW. 160-point inspection, clean customs duty.",
  keywords: [
    "Vintage Luxury Motors",
    "Luxury cars Nigeria",
    "Buy Mercedes Lagos",
    "Lexus RX 350 Nigeria",
    "Range Rover Lagos",
    "Car dealership Victoria Island",
    "Foreign used cars Lagos"
  ],
  openGraph: {
    title: "Vintage Luxury Motors — Exceptional Cars. A Better Way To Buy",
    description:
      "Nigeria's premier automotive showroom in Victoria Island, Lagos. Verified foreign-used and brand new luxury cars.",
    url: "https://vintageluxurymotors.ng",
    siteName: "Vintage Luxury Motors",
    locale: "en_NG",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://images.pexels.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
        <ShowroomProvider>
          <AnnouncementBar />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <ViewingModal />
          <CarFinderModal />
          <SearchModal />
          <FloatingWhatsApp />
        </ShowroomProvider>
      </body>
    </html>
  );
}
