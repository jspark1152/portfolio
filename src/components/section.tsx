import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** 제목 아래 한 줄 설명 */
  lead?: string;
  children: ReactNode;
}

export function Section({ id, title, lead, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-border py-14 sm:py-20">
      <div className="mx-auto max-w-wide px-6">
        <h2 className="text-sm font-semibold tracking-widest text-fg-subtle uppercase">
          {title}
        </h2>
        {lead ? <p className="mt-3 text-lg text-fg-muted">{lead}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
