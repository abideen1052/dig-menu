"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { DessertPlaceholderArt } from "@/components/DessertPlaceholderArt";
import { formatRupeePrice, resolveProductMedia } from "@/lib/cloudinary";
import type { MenuCategory, MenuItem } from "@/types/menu";

interface MediaLightboxProps {
  item: MenuItem | null;
  categoryName?: string;
  onClose: () => void;
}

export function MediaLightbox({
  item,
  categoryName,
  onClose,
}: MediaLightboxProps) {
  const [failedItemId, setFailedItemId] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const mediaError = failedItemId === item.id;
  const resolved = resolveProductMedia(item.media);
  const showVideo = resolved.mode === "video" && resolved.fullVideoUrl && !mediaError;
  const showImage =
    !showVideo &&
    (resolved.lightboxImageUrl || resolved.cardImageUrl) &&
    !mediaError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} media preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1418]/85 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-[#FFFFFF]/15 bg-[#FFFFFF] shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#FA87A4]/20 bg-[#FFF7FA] px-4 py-3 sm:px-5">
          <div className="min-w-0 pr-3">
            {categoryName ? (
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#B9355B] uppercase">
                {categoryName}
              </p>
            ) : null}
            <h3 className="truncate font-display text-lg font-bold text-[#292929] sm:text-xl">
              {item.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex items-center rounded-full bg-[#FFE04B] px-3 py-1 text-sm font-extrabold text-[#292929] ring-1 ring-[#292929]/10">
              {formatRupeePrice(item.price)}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#292929] shadow-xs ring-1 ring-[#292929]/15 transition-colors hover:bg-[#FA87A4] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Media stage supporting portrait & landscape without distortion */}
        <div className="flex max-h-[75dvh] min-h-[280px] w-full items-center justify-center bg-[#181215] p-3 sm:p-5">
          {showVideo && resolved.fullVideoUrl ? (
            <video
              key={resolved.fullVideoUrl}
              src={resolved.fullVideoUrl}
              poster={resolved.posterUrl ?? undefined}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              onError={() => setFailedItemId(item.id)}
              className="max-h-[68dvh] w-auto max-w-full rounded-2xl object-contain"
            />
          ) : showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolved.lightboxImageUrl || resolved.cardImageUrl || ""}
              alt={item.name}
              onError={() => setFailedItemId(item.id)}
              className="max-h-[68dvh] w-auto max-w-full rounded-2xl object-contain"
            />
          ) : (
            <div className="aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl">
              <DessertPlaceholderArt
                category={item.category}
                name={item.name}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function getCategoryNameForItem(
  categories: MenuCategory[],
  categoryId: MenuCategory["id"]
): string | undefined {
  return categories.find((cat) => cat.id === categoryId)?.name;
}
