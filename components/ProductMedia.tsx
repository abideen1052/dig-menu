"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Play } from "lucide-react";
import { DessertPlaceholderArt } from "@/components/DessertPlaceholderArt";
import { resolveProductMedia } from "@/lib/cloudinary";
import type { MenuItem } from "@/types/menu";

interface ProductMediaProps {
  item: MenuItem;
  onExpand: (item: MenuItem) => void;
}

export function ProductMedia({ item, onExpand }: ProductMediaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const resolved = resolveProductMedia(item.media);
  const effectiveMode =
    resolved.mode === "video" && videoFailed
      ? resolved.cardImageUrl && !imageFailed
        ? "image"
        : "placeholder"
      : resolved.mode === "image" && imageFailed
        ? "placeholder"
        : resolved.mode;

  const tryPlayVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Ensure muted property is set on the DOM element before play() for iOS/Android autoplay policies.
    video.muted = true;
    video.defaultMuted = true;
    void video.play().catch(() => {
      // Autoplay can be restricted in low-power modes; poster remains visible.
    });
  }, []);

  useEffect(() => {
    if (effectiveMode !== "video") return;

    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === "undefined") {
      setShouldLoadVideo(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
          videoRef.current?.pause();
        }
      },
      {
        rootMargin: "240px 0px",
        threshold: 0.1,
      }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [effectiveMode]);

  useEffect(() => {
    if (effectiveMode !== "video" || !shouldLoadVideo || !isVisible) return;
    tryPlayVideo();
  }, [effectiveMode, shouldLoadVideo, isVisible, tryPlayVideo]);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#FFE4EC]"
    >
      {/* Main clickable media trigger */}
      <button
        type="button"
        onClick={() => onExpand(item)}
        aria-label={`View ${item.name} in full screen`}
        className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]"
      >
        {effectiveMode === "video" && resolved.previewVideoUrl ? (
          <>
            <video
              ref={videoRef}
              src={shouldLoadVideo ? resolved.previewVideoUrl : undefined}
              poster={resolved.posterUrl ?? undefined}
              autoPlay
              muted
              loop
              playsInline
              preload={shouldLoadVideo ? "metadata" : "none"}
              onLoadedData={() => {
                if (isVisible) tryPlayVideo();
              }}
              onCanPlay={() => {
                if (isVisible) tryPlayVideo();
              }}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#292929]/75 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#FFFFFF] backdrop-blur-xs">
              <Play className="h-2.5 w-2.5 fill-[#FFE04B] text-[#FFE04B]" aria-hidden="true" />
              <span>PREVIEW</span>
            </span>
          </>
        ) : effectiveMode === "image" && resolved.cardImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resolved.cardImageUrl}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <DessertPlaceholderArt
            category={item.category}
            name={item.name}
            compact
          />
        )}
      </button>

      {/* Top-right expand button */}
      <button
        type="button"
        onClick={() => onExpand(item)}
        aria-label={`Expand ${item.name}`}
        className="absolute right-2.5 top-2.5 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/92 text-[#292929] shadow-sm ring-1 ring-[#292929]/10 backdrop-blur-xs transition-transform duration-200 hover:scale-105 hover:bg-[#FFE04B] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]"
      >
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
