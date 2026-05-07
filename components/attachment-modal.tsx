"use client";

import { useEffect, useCallback } from "react";

interface AttachmentModalProps {
  url: string;
  onClose: () => void;
}

function isPdf(url: string) {
  return url.toLowerCase().includes(".pdf");
}

export function AttachmentModal({ url, onClose }: AttachmentModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#fefdf1] border-4 border-[#373830] flex flex-col"
        style={{ boxShadow: "8px 8px 0 #373830" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b-4 border-[#373830] bg-[#e9e9da] shrink-0">
          <span className="font-retro text-[9px] text-[#373830] uppercase tracking-widest">
            📎 Comprobante
          </span>
          <div className="flex items-center gap-3">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-retro text-[8px] text-[#006d8c] hover:underline"
            >
              Abrir en nueva pestaña ↗
            </a>
            <button
              onClick={onClose}
              className="font-retro text-[9px] text-[#be2d06] hover:bg-[#f95630]/10 px-3 py-1 border-2 border-[#be2d06] cursor-pointer transition-colors"
            >
              ✕ CERRAR
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto min-h-0">
          {isPdf(url) ? (
            <iframe
              src={url}
              className="w-full h-full min-h-[70vh]"
              title="Comprobante de pago"
            />
          ) : (
            <div className="flex items-center justify-center p-4 min-h-[50vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt="Comprobante de pago"
                className="max-w-full max-h-[75vh] object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
