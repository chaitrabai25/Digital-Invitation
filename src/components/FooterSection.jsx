import React from 'react';
import ToranaBorder from './ToranaBorder';

export default function FooterSection({ config, onReplayGates }) {
  return (
    <footer className="footer">
      <p className="footer__blessings">With love &amp; blessings</p>
      <p className="footer__couple">
        {config.groomFirstName} &amp; {config.brideFirstName}
      </p>
      <p className="footer__parents">
        {config.families.groomParents} &amp; {config.families.brideParents}
      </p>

      <div className="footer__replay">
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={onReplayGates}
        >
          Replay Gates
        </button>
      </div>

      <ToranaBorder position="bottom" />
    </footer>
  );
}
