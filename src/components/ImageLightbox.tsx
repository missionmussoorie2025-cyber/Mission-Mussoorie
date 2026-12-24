import React, { useEffect, useRef } from "react";
import { useTranslation } from "../contexts/TranslationContext";
import type { ExplanationImage } from "./ExplanationBlock";

interface Props {
  image: ExplanationImage | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<Props> = ({ image, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (!image) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="lb-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t("Diagram preview: {alt}", { alt: image.alt })}
      onClick={onClose}
    >
      <div className="lb-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lb-head">
          <span className="lb-title">{image.alt}</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="lb-close"
            onClick={onClose}
          >
            {t("Close")}
          </button>
        </div>
        <div className="lb-body">
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="lb-img"
          />
        </div>
      </div>
    </div>
  );
};
