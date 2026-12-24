import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function FamiliesSection({ families }) {
  const [ref, isVisible] = useReveal();

  return (
    <section className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">With Blessings Of</p>
        <h2 className="section-title">Two Families United</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        <div className="families-grid">
          <article className="family-card">
            <p className="family-card__label">{families.groomLabel}</p>
            <h3 className="family-card__parents">{families.groomParents}</h3>
            <p className="family-card__place">{families.groomPlace}</p>
          </article>

          <div className="families-amp-badge" aria-hidden="true">
            &amp;
          </div>

          <article className="family-card">
            <p className="family-card__label">{families.brideLabel}</p>
            <h3 className="family-card__parents">{families.brideParents}</h3>
            <p className="family-card__place">{families.bridePlace}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
