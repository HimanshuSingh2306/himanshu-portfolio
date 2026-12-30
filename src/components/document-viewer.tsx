"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { ApprovedDocument } from "@/content/models";

export type ViewerItem = { title: string; media: ApprovedDocument };

export function DocumentViewer({ items, label = "View Certificate" }: {
  items: ViewerItem[];
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : items[index];
  const media = current?.media;
  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);
  if (!items.length) return null;
  const group = items.length > 1;
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="view-document"
        aria-haspopup="dialog"
        aria-label={group ? label : label + " — " + items[0]?.title}
        onClick={() => setIndex(0)}
      >
        <FileText size={16} aria-hidden /> {label}
      </button>
      {current && media && <dialog
        ref={dialog}
        className="document-modal"
        aria-labelledby={titleId}
        onClose={() => {
          setZoom(false);
          setFailed(false);
          setIndex(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a, select");
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="document-heading">
          <div>
            <span className="mono">{media?.kind === "pdf" ? "PDF" : "Document"} · Himanshu Singh</span>
            <h2 id={titleId} aria-live="polite">{current?.title}</h2>
          </div>
          <button type="button" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
        </div>

            {group && (
              <select aria-label="Select certificate" value={index ?? 0}
                onChange={event => { setZoom(false); setFailed(false); setIndex(Number(event.target.value)); }}>
                {items.map((item, i) => <option key={item.title} value={i}>{i+1}. {item.title}</option>)}
              </select>
            )}
            <div className="document-stage" key={current.title} data-zoom={zoom}
              onErrorCapture={event => {
                if (event.target instanceof HTMLImageElement) {
                  setZoom(false);
                  setFailed(true);
                }
              }}
              tabIndex={zoom ? 0 : undefined} role="region" aria-label="Document preview">
              {media.kind === "image" ? (
                failed ? <p role="status">Image unavailable. Try opening the full image.</p> :
                  <Image {...media.image} alt={media.image.alt} unoptimized loading="eager" />
              ) : (
                <iframe src={media.file + "#view=FitH"} title={media.alt} tabIndex={-1} />
              )}
            </div>
            {media.kind === "image" && !failed && (
              <p className="zoom-hint">{zoom ? "Scroll inside the image to read it." : "Enlarge here or open the full image in a new tab."}</p>
            )}
            <div className="document-actions">
              {media.kind === "image" && !failed && (
                <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                  {zoom ? "Fit image" : "Enlarge"}
                </button>
              )}
              <a target="_blank" rel="noopener noreferrer"
                href={media.kind === "pdf" ? media.file : media.image.src}>
                {media.kind === "pdf" ? "Open PDF" : "Open full size"} <ArrowUpRight size={16} aria-hidden />
                <span className="sr-only"> in a new tab</span>
              </a>
              {media.kind === "pdf" && <a href={media.file} download>Download PDF ↓</a>}
            </div>

      </dialog>}
    </>
  );
}
