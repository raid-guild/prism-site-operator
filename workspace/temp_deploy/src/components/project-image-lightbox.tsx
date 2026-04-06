"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function ProjectImageLightbox({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`block overflow-hidden rounded-2xl border border-border bg-white text-left ${className || ""}`}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover transition duration-200 hover:scale-[1.02]" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setOpen(false)}>
          <div className="relative max-h-[90vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
              aria-label="Close image"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={src} alt={alt} className="max-h-[90vh] w-full rounded-2xl object-contain" />
          </div>
        </div>
      ) : null}
    </>
  );
}
