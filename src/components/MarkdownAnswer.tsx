import React, { useState } from "react";
import { useApiConfig } from "../contexts/ApiConfigContext";
import { useTranslation } from "../contexts/TranslationContext";
import type { ExplanationImage } from "./ExplanationBlock";
import { ImageLightbox } from "./ImageLightbox";

interface MarkdownAnswerProps {
  text: string;
  sources?: Array<{ title: string; uri: string }>;
  superKalamUrl?: string;
  sourceName?: string;
  sourceUrl?: string;
}

function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const pattern =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\((https?:\/\/[^\s)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`}>{token.slice(2, -2)}</strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={`${keyPrefix}-i-${idx++}`}>{token.slice(1, -1)}</em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code key={`${keyPrefix}-c-${idx++}`}>{token.slice(1, -1)}</code>
      );
    } else if (token.startsWith("[") && token.includes("](")) {
      const linkMatch = token.match(/^\[(.*?)\]\((https?:\/\/[^\s)]+)\)$/);
      if (linkMatch) {
        parts.push(
          <a
            key={`${keyPrefix}-a-${idx++}`}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="m-ans-link"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

export const MarkdownAnswer: React.FC<MarkdownAnswerProps> = ({
  text,
  sources,
  superKalamUrl,
  sourceName,
  sourceUrl
}) => {
  const [lightboxImage, setLightboxImage] = useState<ExplanationImage | null>(
    null
  );
  const { apiUrl } = useApiConfig();
  const { t } = useTranslation();

  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const raw = lines[i].trim();
    if (!raw) {
      i += 1;
      continue;
    }

    // Trailing [Word Count: XXX] badge line
    if (/^\[Word Count:\s*\d+\s*\]$/i.test(raw)) {
      blocks.push(
        <div className="m-ans-wc" key={`wc-${blockKey++}`}>
          {raw}
        </div>
      );
      i += 1;
      continue;
    }

    // Diagram image line: ![Alt text](https://...)
    const imgMatch = raw.match(/^!\[(.*?)\]\((https?:\/\/[^\s)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1] || "UPSC Mains Diagram / Flowchart";
      const rawSrc = imgMatch[2];
      const proxySrc = apiUrl(
        `/api/image-proxy?url=${encodeURIComponent(rawSrc)}`
      );
      blocks.push(
        <div className="m-ans-diagram" key={`diag-${blockKey++}`}>
          <div
            className="m-ans-diagram-card"
            role="button"
            tabIndex={0}
            onClick={() => setLightboxImage({ src: proxySrc, alt })}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxImage({ src: proxySrc, alt });
              }
            }}
            title={t("clickToViewFullDiagram")}
          >
            <img
              src={proxySrc}
              alt={alt}
              className="m-ans-diagram-img"
              loading="lazy"
            />
            <div className="m-ans-diagram-bar">
              <span className="m-ans-diagram-badge">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                {t("Click diagram to enlarge")}
              </span>
            </div>
          </div>
          {alt ? <span className="m-ans-diagram-caption">{alt}</span> : null}
        </div>
      );
      i += 1;
      continue;
    }

    // Markdown Table block: | Col 1 | Col 2 |
    if (raw.startsWith("|") && raw.endsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      if (tableLines.length >= 2) {
        const headerRow = tableLines[0]
          .split("|")
          .map((c) => c.trim())
          .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        const isSep = /^\|?[\s\-:|]+\|?$/.test(tableLines[1]);
        const bodyRows = (isSep ? tableLines.slice(2) : tableLines.slice(1)).map(
          (row) =>
            row
              .split("|")
              .map((c) => c.trim())
              .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1)
        );

        blocks.push(
          <div className="m-ans-table-wrap" key={`tbl-${blockKey++}`}>
            <table className="m-ans-table">
              <thead>
                <tr>
                  {headerRow.map((cell, cIdx) => (
                    <th key={`th-${cIdx}`}>
                      {renderInline(cell, `th-${blockKey}-${cIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr key={`tr-${rIdx}`}>
                    {row.map((cell, cIdx) => (
                      <td key={`td-${rIdx}-${cIdx}`}>
                        {renderInline(cell, `td-${blockKey}-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Markdown headings (#, ##, ###, ####)
    const headingMatch = raw.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <h4 className="m-ans-h" key={`h-${blockKey++}`}>
          {renderInline(headingMatch[2], `h-${blockKey}`)}
        </h4>
      );
      i += 1;
      continue;
    }

    // Standalone bold subheading line like **Introduction** or **Stakeholders Involved:**
    if (/^\*\*[^*]{2,90}\*\*:?$/.test(raw)) {
      const cleanedHeading = raw.replace(/^\*\*|\*\*:?$/g, "").replace(/:$/, "");
      blocks.push(
        <h4 className="m-ans-h" key={`bh-${blockKey++}`}>
          {cleanedHeading}
        </h4>
      );
      i += 1;
      continue;
    }

    // Unordered list block
    if (/^[-*•]\s+/.test(raw)) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = cur.match(/^[-*•]\s+(.+)$/);
        if (!m) break;
        items.push(m[1]);
        i += 1;
      }
      blocks.push(
        <ul className="m-ans-list" key={`ul-${blockKey++}`}>
          {items.map((item, idx) => (
            <li key={`li-${idx}`}>
              {renderInline(item, `ul-${blockKey}-${idx}`)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list block
    if (/^\d+[.)]\s+/.test(raw)) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = cur.match(/^\d+[.)]\s+(.+)$/);
        if (!m) break;
        items.push(m[1]);
        i += 1;
      }
      blocks.push(
        <ol className="m-ans-olist" key={`ol-${blockKey++}`}>
          {items.map((item, idx) => (
            <li key={`oli-${idx}`}>
              {renderInline(item, `ol-${blockKey}-${idx}`)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (collect consecutive non-empty, non-list/non-heading lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        /^#{1,4}\s+/.test(cur) ||
        /^[-*•]\s+/.test(cur) ||
        /^\d+[.)]\s+/.test(cur) ||
        /^!\[(.*?)\]\((https?:\/\/[^\s)]+)\)$/.test(cur) ||
        (cur.startsWith("|") && cur.endsWith("|")) ||
        /^\*\*[^*]{2,90}\*\*:?$/.test(cur) ||
        /^\[Word Count:\s*\d+\s*\]$/i.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p className="m-ans-p" key={`p-${blockKey++}`}>
          {renderInline(paraLines.join(" "), `p-${blockKey}`)}
        </p>
      );
    }
  }

  return (
    <div className="m-ans-body">
      {blocks}

      {sourceUrl || superKalamUrl ? (
        <div className="m-sources">
          <span className="m-sources-label">{t("Official Source:")}</span>
          <div className="m-sources-list">
            <a
              href={sourceUrl || superKalamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="m-source-link"
            >
              {sourceName || "SuperKalam (superkalam.com) Question Solution"} ↗
            </a>
          </div>
        </div>
      ) : sources && sources.length > 0 ? (
        <div className="m-sources">
          <span className="m-sources-label">{t("Grounded Sources:")}</span>
          <div className="m-sources-list">
            {sources.map((s, idx) => (
              <a
                key={`src-${idx}`}
                href={s.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="m-source-link"
              >
                {s.title || s.uri}
              </a>
            ))}
          </div>
        </div>
      ) : null}

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
};
