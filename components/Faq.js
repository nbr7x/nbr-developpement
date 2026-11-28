'use client';

import { useState } from 'react';

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq__item" data-open={isOpen} data-reveal style={{ '--d': `${i * 50}ms` }}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                {f.q}
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__answer" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
