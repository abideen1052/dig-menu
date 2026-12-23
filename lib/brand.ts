export const BRAND_CONFIG = {
  name: "Maniac Desserts",
  tagline: "SINCE 2025",
  menuHeading: "OUR MENU",
  footerTagline: "Made with love for dessert lovers.",
  /**
   * Optional real brand logo URL or local asset path (e.g., "/brand/logo.png").
   * When empty, a crisp typographic wordmark is rendered without approximating
   * or distorting the official logo artwork.
   */
  logoUrl: process.env.NEXT_PUBLIC_MANIAC_LOGO_URL?.trim() || "",
  colors: {
    pink: "#FA87A4",
    yellow: "#FFE04B",
    white: "#FFFFFF",
    ink: "#292929",
  },
} as const;
