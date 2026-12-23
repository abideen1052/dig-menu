export type CategoryId = "loaded-bomboloni" | "milk-shakes" | "mini-pancakes";

export type MediaType = "video" | "image";

export interface ProductMediaConfig {
  /** Preferred media type to display when available */
  type: MediaType;
  /** Cloudinary full URL or public ID for product video */
  videoUrl: string;
  /** Cloudinary full URL or public ID for lightweight video poster/thumbnail */
  thumbnailUrl: string;
  /** Cloudinary full URL or public ID for product image */
  imageUrl: string;
  /** Optional fallback image URL or public ID */
  fallbackImageUrl?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  /** Price in INR (number or formatted range like "10/20") */
  price: number | string;
  category: CategoryId;
  media: ProductMediaConfig;
}

export interface MenuCategory {
  id: CategoryId;
  name: string;
  shortLabel: string;
  description: string;
}

export interface ResolvedProductMedia {
  /** Effective display mode based on available assets */
  mode: "video" | "image" | "placeholder";
  /** Lightweight muted looping preview video (max 8s, optimized for mobile cards) */
  previewVideoUrl: string | null;
  /** Higher-quality full video loaded only when expanded in the lightbox */
  fullVideoUrl: string | null;
  /** Poster/thumbnail image shown before video playback */
  posterUrl: string | null;
  /** Optimized card image when mode is image (or fallback) */
  cardImageUrl: string | null;
  /** Large optimized image for the lightbox */
  lightboxImageUrl: string | null;
}
