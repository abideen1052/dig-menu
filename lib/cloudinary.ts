import type { ProductMediaConfig, ResolvedProductMedia } from "@/types/menu";

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "";
const CLOUDINARY_BASE_FOLDER =
  process.env.NEXT_PUBLIC_CLOUDINARY_BASE_FOLDER?.trim() || "";

const CLOUDINARY_UPLOAD_MARKER = "/upload/";

function cleanSource(source?: string | null): string {
  return source?.trim() || "";
}

function isAbsoluteUrl(value: string): boolean {
  return /^https?:\/\//i.test(value) || value.startsWith("/");
}

function isCloudinaryUrl(value: string): boolean {
  return value.includes("res.cloudinary.com") && value.includes(CLOUDINARY_UPLOAD_MARKER);
}

/**
 * Injects Cloudinary transformation directives into an existing Cloudinary URL
 * when no custom transformation block is already specified.
 */
function injectCloudinaryTransforms(url: string, transforms: string): string {
  if (!isCloudinaryUrl(url)) {
    return url;
  }

  const [prefix, rest] = url.split(CLOUDINARY_UPLOAD_MARKER);
  if (!rest) return url;

  const firstSegment = rest.split("/")[0] || "";
  const hasVersionOnly = /^v\d+$/.test(firstSegment);
  const looksLikePublicId = !firstSegment.includes(",") && !firstSegment.includes("_");

  if (hasVersionOnly || looksLikePublicId) {
    return `${prefix}${CLOUDINARY_UPLOAD_MARKER}${transforms}/${rest}`;
  }

  return url;
}

function buildUrlFromPublicId(
  publicId: string,
  resourceType: "image" | "video",
  transforms: string,
  extension?: string
): string | null {
  if (!CLOUDINARY_CLOUD_NAME) {
    return null;
  }

  const normalizedId = publicId.replace(/^\/+/, "");
  const fullPublicId =
    CLOUDINARY_BASE_FOLDER && !normalizedId.startsWith(`${CLOUDINARY_BASE_FOLDER}/`)
      ? `${CLOUDINARY_BASE_FOLDER}/${normalizedId}`
      : normalizedId;

  const suffix = extension && !/\.[a-z0-9]+$/i.test(fullPublicId) ? `.${extension}` : "";

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload/${transforms}/${fullPublicId}${suffix}`;
}

export function buildCloudinaryImageUrl(
  source: string | undefined,
  variant: "card" | "lightbox" = "card"
): string | null {
  const cleaned = cleanSource(source);
  if (!cleaned) return null;

  const transforms =
    variant === "lightbox"
      ? "f_auto,q_auto,w_1400,c_limit"
      : "f_auto,q_auto,w_640,c_fill,g_auto";

  if (isCloudinaryUrl(cleaned)) {
    return injectCloudinaryTransforms(cleaned, transforms);
  }

  if (isAbsoluteUrl(cleaned)) {
    return cleaned;
  }

  return buildUrlFromPublicId(cleaned, "image", transforms);
}

export function buildCloudinaryVideoUrl(
  source: string | undefined,
  variant: "preview" | "full" = "preview"
): string | null {
  const cleaned = cleanSource(source);
  if (!cleaned) return null;

  // Preview clips are muted, capped at 8s, lightweight width, and auto-codec
  // to preserve mobile data and ensure smooth playback on average Android devices.
  const transforms =
    variant === "preview"
      ? "f_auto,q_auto:eco,w_540,so_0,du_8,ac_none"
      : "f_auto,q_auto,w_1080";

  if (isCloudinaryUrl(cleaned)) {
    return injectCloudinaryTransforms(cleaned, transforms);
  }

  if (isAbsoluteUrl(cleaned)) {
    return cleaned;
  }

  return buildUrlFromPublicId(cleaned, "video", transforms);
}

export function buildCloudinaryVideoPosterUrl(
  thumbnailSource: string | undefined,
  videoSource: string | undefined,
  fallbackImageSource?: string
): string | null {
  const explicitThumb = buildCloudinaryImageUrl(thumbnailSource, "card");
  if (explicitThumb) return explicitThumb;

  const cleanedVideo = cleanSource(videoSource);
  if (cleanedVideo) {
    const posterTransforms = "so_0,f_auto,q_auto,w_640";
    if (isCloudinaryUrl(cleanedVideo)) {
      const transformed = injectCloudinaryTransforms(cleanedVideo, posterTransforms);
      return transformed.replace(/\.(mp4|webm|mov|m4v)(\?.*)?$/i, ".jpg$2");
    }
    if (!isAbsoluteUrl(cleanedVideo)) {
      return buildUrlFromPublicId(cleanedVideo, "video", posterTransforms, "jpg");
    }
  }

  return buildCloudinaryImageUrl(fallbackImageSource, "card");
}

/**
 * Resolves all optimized Cloudinary media URLs for a menu product without
 * ever emitting broken URLs when media has not yet been uploaded.
 */
export function resolveProductMedia(media: ProductMediaConfig): ResolvedProductMedia {
  const previewVideoUrl = buildCloudinaryVideoUrl(media.videoUrl, "preview");
  const fullVideoUrl = buildCloudinaryVideoUrl(media.videoUrl, "full");
  const cardImageUrl =
    buildCloudinaryImageUrl(media.imageUrl, "card") ??
    buildCloudinaryImageUrl(media.fallbackImageUrl, "card");
  const lightboxImageUrl =
    buildCloudinaryImageUrl(media.imageUrl, "lightbox") ??
    buildCloudinaryImageUrl(media.fallbackImageUrl, "lightbox");
  const posterUrl = buildCloudinaryVideoPosterUrl(
    media.thumbnailUrl,
    media.videoUrl,
    media.imageUrl || media.fallbackImageUrl
  );

  if (media.type === "video" && previewVideoUrl && fullVideoUrl) {
    return {
      mode: "video",
      previewVideoUrl,
      fullVideoUrl,
      posterUrl,
      cardImageUrl,
      lightboxImageUrl,
    };
  }

  if (cardImageUrl && lightboxImageUrl) {
    return {
      mode: "image",
      previewVideoUrl: null,
      fullVideoUrl: null,
      posterUrl,
      cardImageUrl,
      lightboxImageUrl,
    };
  }

  return {
    mode: "placeholder",
    previewVideoUrl: null,
    fullVideoUrl: null,
    posterUrl: null,
    cardImageUrl: null,
    lightboxImageUrl: null,
  };
}

export function formatRupeePrice(price: number | string): string {
  return `₹${price}`;
}
