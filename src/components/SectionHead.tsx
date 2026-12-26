import type { ReactNode } from "react";

type SectionHeadProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  id?: string;
};

export function SectionHead({ index, label, title, description, aside, id }: SectionHeadProps) {
  return (
    <div className="section-head" id={id}>
      <div className="section-head__rule">
        <span>{index}</span>
        <span>{label}</span>
      </div>
      <div className="section-head__grid">
        <h2>{title}</h2>
        <div className="section-head__copy">
          {description && <p>{description}</p>}
          {aside}
        </div>
      </div>
    </div>
  );
}
