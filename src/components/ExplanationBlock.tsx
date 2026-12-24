import React, { useState } from "react";
import { useTranslation } from "../contexts/TranslationContext";

export interface ExplanationImage {
  src: string;
  alt: string;
}

interface Props {
  text: string;
  onImageClick?: (img: ExplanationImage) => void;
}

const IMAGE_REGEX = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g;

function renderInlineBold(str: string): React.ReactNode[] {
  const parts = str.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

type Segment =
  | { type: "text"; content: string }
  | { type: "image"; alt: string; src: string };

function splitTextAndImages(input: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  IMAGE_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = IMAGE_REGEX.exec(input)) !== null) {
    const before = input.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: "text", content: before });
    segments.push({
      type: "image",
      alt: match[1].trim() || "Explanation diagram",
      src: match[2].trim()
    });
    lastIndex = match.index + match[0].length;
  }
  const rest = input.slice(lastIndex).trim();
  if (rest) segments.push({ type: "text", content: rest });
  return segments;
}

export const ExplanationBlock: React.FC<Props> = ({ text, onImageClick }) => {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [retryCounts, setRetryCounts] = useState<Record<string, number>>({});
  const { t } = useTranslation();

  const normalized = String(text || "")
    .replace(/\r\n/g, "\n")
    // Ensure markdown images sit in their own blocks
    .replace(/(!\[[^\]]*\]\(https?:\/\/[^\s)]+\))/g, "\n\n$1\n\n")
    // Normalize inline markdown bullets like "text. * Point 1 * Point 2"
    .replace(/\s+\*\s+(?=[A-Z0-9])/g, "\n- ")
    // Split chained "**Statement N ...:**" lines cleanly
    .replace(/([^\n])\s*(\*\*(?:Statement|कथन|વિધાન)\s+\d+)/g, "$1\n\n$2")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const renderTextBlock = (blockText: string, keyPrefix: string) => {
    const lines = blockText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) return null;

    const isList = lines.every((l) => /^[-*•]\s+/.test(l));
    if (isList) {
      return (
        <ul className="q-exp-list" key={keyPrefix}>
          {lines.map((l, lIdx) => (
            <li key={lIdx}>{renderInlineBold(l.replace(/^[-*•]\s+/, ""))}</li>
          ))}
        </ul>
      );
    }

    const hasMixedBullets = lines.some((l) => /^[-*•]\s+/.test(l));
    if (hasMixedBullets) {
      const intro: string[] = [];
      const bullets: string[] = [];
      lines.forEach((l) => {
        if (/^[-*•]\s+/.test(l)) {
          bullets.push(l.replace(/^[-*•]\s+/, ""));
        } else {
          intro.push(l);
        }
      });
      return (
        <React.Fragment key={keyPrefix}>
          {intro.length > 0 && <p>{renderInlineBold(intro.join(" "))}</p>}
          {bullets.length > 0 && (
            <ul className="q-exp-list">
              {bullets.map((b, i) => (
                <li key={i}>{renderInlineBold(b)}</li>
              ))}
            </ul>
          )}
        </React.Fragment>
      );
    }

    return (
      <div className="q-exp-paras" key={keyPrefix}>
        {lines.map((line, lIdx) => (
          <p key={lIdx}>{renderInlineBold(line)}</p>
        ))}
      </div>
    );
  };

  const renderImage = (alt: string, src: string, keyPrefix: string) => {
    const isFailed = !!failedSrcs[src];
    const retry = retryCounts[src] || 0;

    if (isFailed) {
      return (
        <div className="q-exp-fallback" key={keyPrefix}>
          <span className="q-exp-fallback-title">
            {t("Diagram: {alt}", { alt })}
          </span>
          <span className="q-exp-fallback-sub">
            {t("Unable to load external diagram image.")}
          </span>
          <button
            type="button"
            className="q-reset"
            onClick={() => {
              setFailedSrcs((prev) => ({ ...prev, [src]: false }));
              setRetryCounts((prev) => ({ ...prev, [src]: retry + 1 }));
            }}
          >
            {t("Retry")}
          </button>
        </div>
      );
    }

    return (
      <figure className="q-exp-fig" key={`${keyPrefix}-${retry}`}>
        <button
          type="button"
          className="q-exp-fig-btn"
          aria-label={t("Enlarge diagram: {alt}", { alt })}
          onClick={() => onImageClick?.({ src, alt })}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="q-exp-img"
            onError={() => setFailedSrcs((prev) => ({ ...prev, [src]: true }))}
          />
        </button>
        <figcaption className="q-exp-cap">
          <span>{alt}</span>
          <span className="q-exp-zoom">{t("Click to enlarge")}</span>
        </figcaption>
      </figure>
    );
  };

  const rawBlocks = normalized.split(/\n{2,}/);

  return (
    <div className="q-exp-body">
      {rawBlocks.map((block, bIdx) => {
        const segments = splitTextAndImages(block);
        return segments.map((seg, sIdx) => {
          const key = `${bIdx}-${sIdx}`;
          if (seg.type === "image") {
            return renderImage(seg.alt, seg.src, key);
          }
          return renderTextBlock(seg.content, key);
        });
      })}
    </div>
  );
};
