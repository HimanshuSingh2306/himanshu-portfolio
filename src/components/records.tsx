import type { Credential } from "@/content/models";
import { DocumentViewer } from "./document-viewer";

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

export function CertificateAction({ records }: { records: Credential[] }) {
  const items = records.flatMap(c =>
    c.received && c.reviewed && c.publiclyVisible && c.preview
      ? [{ title: c.title, media: c.preview }] : []
  );
  if (!items.length) return null;
  return <DocumentViewer items={items} label={items.length > 1 ? "View Certificates (" + items.length + ")" : undefined} />;
}
