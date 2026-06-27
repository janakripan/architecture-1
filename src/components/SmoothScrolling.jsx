"use client";
import { ReactLenis } from 'lenis/react';

export default function SmoothScrolling({ children }) {
  return (
    <ReactLenis root>
      {children}
    </ReactLenis>
  );
}
