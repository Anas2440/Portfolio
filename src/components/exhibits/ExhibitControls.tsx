import type { ReactNode } from 'react';

export function Choices<T extends string>({ label, values, selected, onSelect }: {
  label: string;
  values: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="exhibit-choices" role="group" aria-label={label}>
      {values.map(value => (
        <button type="button" key={value} aria-pressed={value === selected} onClick={() => onSelect(value)}>{value}</button>
      ))}
    </div>
  );
}

export function Exhibit({ title, note = 'Concept simulation · Illustrative sample data', children }: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="project-exhibit" aria-labelledby="exhibit-title">
      <p className="exhibit-disclosure">{note}</p>
      <h2 id="exhibit-title">{title}</h2>
      {children}
    </section>
  );
}
