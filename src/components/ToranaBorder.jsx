import React from 'react';
import floralToranaImg from '../assets/floral-torana.jpg';

/**
 * Realistic South Indian marigold, jasmine, crimson rose & mango-leaf
 * floral torana border blended seamlessly onto the royal card canvas.
 */
export default function ToranaBorder({ position = 'top' }) {
  return (
    <div
      className={`torana-wrap ${
        position === 'bottom' ? 'torana-wrap--bottom' : ''
      }`}
      aria-hidden="true"
    >
      <img
        src={floralToranaImg}
        alt=""
        className="torana-img"
      />
    </div>
  );
}
