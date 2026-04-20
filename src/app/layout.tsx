import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/common/SmoothScroll";
import CustomCursor from "@/components/common/CustomCursor";
import Footer from "@/components/common/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "LUXE REALTY | Cinematic Luxury Properties",
  description: "Experience the world's most exclusive real estate through a cinematic lens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" >
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <CustomCursor />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html >
  );
}
