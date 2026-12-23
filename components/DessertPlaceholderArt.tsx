import type { CategoryId } from "@/types/menu";

interface DessertPlaceholderArtProps {
  category: CategoryId;
  name: string;
  compact?: boolean;
}

/**
 * Branded placeholder artwork rendered when a product's photo or video has not
 * yet been uploaded to Cloudinary. Uses minimal geometric dessert motifs so it
 * is clearly a branded menu placeholder rather than a fake product photo.
 */
export function DessertPlaceholderArt({
  category,
  name,
  compact = false,
}: DessertPlaceholderArtProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFE4EC] via-[#FFF6F9] to-[#FFF6C9] p-4 text-center select-none">
      {/* Subtle soft polka dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-5 -top-5 h-20 w-20 rounded-full bg-[#FA87A4]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-4 h-24 w-24 rounded-full bg-[#FFE04B]/35"
      />

      <div
        className={`relative flex items-center justify-center rounded-2xl bg-[#FFFFFF]/85 shadow-sm ring-1 ring-[#FA87A4]/25 ${
          compact ? "h-14 w-14" : "h-20 w-20"
        }`}
      >
        <CategoryMotif category={category} compact={compact} />
      </div>

      <span
        className={`relative mt-3 max-w-[90%] truncate font-display font-semibold text-[#292929]/80 ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        {name}
      </span>
      <span className="relative mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#B9355B]/80 uppercase">
        Preview Coming Soon
      </span>
    </div>
  );
}

function CategoryMotif({
  category,
  compact,
}: {
  category: CategoryId;
  compact: boolean;
}) {
  const sizeClass = compact ? "h-8 w-8" : "h-11 w-11";

  if (category === "milk-shakes") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M27 6L24 16"
          stroke="#292929"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M14 18C14 13.5 18.5 11 24 11C29.5 11 34 13.5 34 18"
          fill="#FFE04B"
          stroke="#292929"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M15 18H33L30.5 40C30.3 41.2 29.3 42 28.1 42H19.9C18.7 42 17.7 41.2 17.5 40L15 18Z"
          fill="#FA87A4"
          stroke="#292929"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="28" r="2" fill="#FFFFFF" />
        <circle cx="27" cy="33" r="1.5" fill="#FFE04B" />
      </svg>
    );
  }

  if (category === "mini-pancakes") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <ellipse
          cx="24"
          cy="35"
          rx="14"
          ry="5"
          fill="#FFE04B"
          stroke="#292929"
          strokeWidth="2.2"
        />
        <ellipse
          cx="24"
          cy="27"
          rx="13"
          ry="5"
          fill="#FFE87A"
          stroke="#292929"
          strokeWidth="2.2"
        />
        <ellipse
          cx="24"
          cy="19"
          rx="12"
          ry="4.8"
          fill="#FFE04B"
          stroke="#292929"
          strokeWidth="2.2"
        />
        <path
          d="M15 18C17 21 20 20 22 22C24 24 26 20 29 21C31 21.8 32 19.5 33 18"
          stroke="#FA87A4"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Loaded Bomboloni motif
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={sizeClass}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="25"
        r="14"
        fill="#FFE04B"
        stroke="#292929"
        strokeWidth="2.2"
      />
      <path
        d="M11 22C13 14.5 18 11 24 11C30 11 35 14.5 37 22C34.5 24 31.5 21 28.5 23.5C25.5 26 22.5 22 19.5 24C16.5 26 13.5 24 11 22Z"
        fill="#FA87A4"
        stroke="#292929"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="17" r="1.5" fill="#FFFFFF" />
      <circle cx="27" cy="16" r="1.5" fill="#FFE04B" />
      <circle cx="31" cy="19" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}
