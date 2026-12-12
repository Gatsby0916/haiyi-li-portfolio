import { type ReactNode } from 'react';

export default function Section({ id, label, children }: {id: string; label: string; children: ReactNode}) {
  return (
    <section id={id} className="wrap chapter" aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'} className="eyebrow">{label}</h2>
      <div className="chapter-content">{children}</div>
    </section>
  );
}
