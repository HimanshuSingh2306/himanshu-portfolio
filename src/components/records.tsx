import Image from "next/image";
import type { Background } from "@/content/models";

export function Certificate({
  item,
}: {
  item: Background["certifications"][number];
}) {
  if (!item.received || !item.publiclyVisible) return null;
  const media = item.preview;
  return (
    <article className="panel">
      <h3>{item.title}</h3>
      <p>
        {[item.issuer, item.date].filter(Boolean).join(" · ")}
      </p>
      {item.verification && <a href={item.verification}>Verify credential ↗</a>}
      {media?.kind === "image" && (
        <details>
          <summary>Enlarge certificate</summary>
          <Image {...media.image} alt={media.image.alt} />
          <a href={media.image.src}>Open full image</a>
        </details>
      )}
      {media?.kind === "pdf" && (
        <DocumentView file={media.file} title={item.title} />
      )}
    </article>
  );
}

export function DocumentView({
  file,
  title,
  resume = false,
}: {
  file: string;
  title: string;
  resume?: boolean;
}) {
  return (
    <div>
      <a href={file}>{resume ? "View Full Resume" : "Open PDF"} ↗</a>
      {resume && (
        <a download href={file}>
          Download Resume ↓
        </a>
      )}
      <details>
        <summary>Preview {resume ? "resume" : "certificate"}</summary>
        <iframe
          src={file}
          title={title}
          loading="lazy"
          className="h-[65vh] w-full"
        />
      </details>
    </div>
  );
}
