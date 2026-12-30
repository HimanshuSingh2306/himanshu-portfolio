import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="px-5 md:px-8 lg:px-12">
      <div className="mx-auto max-w-site">{children}</div>
    </div>
  );
}
