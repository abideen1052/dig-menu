import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maniac Desserts | Digital Menu — Since 2025",
  description:
    "Explore Loaded Bomboloni, Milk Shakes, and Mini Pancakes from Maniac Desserts. Freshly crafted, served sweet since 2025.",
  applicationName: "Maniac Desserts Menu",
  keywords: [
    "Maniac Desserts",
    "Digital Menu",
    "Loaded Bomboloni",
    "Milk Shakes",
    "Mini Pancakes",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FA87A4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF7FA] text-[#292929] font-sans selection:bg-[#FFE04B] selection:text-[#292929]">
        {children}
      </body>
    </html>
  );
}
