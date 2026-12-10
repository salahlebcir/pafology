import React from "react";
import type { ImageCropViewport } from "@/data/fighter";

interface FramedImageProps {
  src: string;
  alt: string;
  crop?: ImageCropViewport;
  className?: string;
}

export default function FramedImage({
  src,
  alt,
  crop,
  className = "",
}: FramedImageProps) {
  if (crop) {
    return (
      <div className={`relative overflow-hidden bg-[#E5E7EB] ${className}`}>
        <img
          src={src}
          alt={alt}
          className="max-w-none select-none"
          style={{
            position: "absolute",
            width: `${(1 / crop.w) * 100}%`,
            height: `${(1 / crop.h) * 100}%`,
            maxWidth: "none",
            left: `${(-crop.x / crop.w) * 100}%`,
            top: `${(-crop.y / crop.h) * 100}%`,
          }}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E5E7EB] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full select-none object-cover object-center"
      />
    </div>
  );
}
