import React, { useEffect, useRef } from 'react';
import katex from 'katex';

export default function MathView({ math, block = false, displayMode = false }) {
  const containerRef = useRef(null);
  const isBlock = block || displayMode;

  useEffect(() => {
    if (containerRef.current && math) {
      katex.render(math, containerRef.current, {
        displayMode: isBlock,
        throwOnError: false,
      });
    }
  }, [math, isBlock]);

  return <span ref={containerRef} className={isBlock ? 'katex-block' : 'katex-inline'} />;
}
