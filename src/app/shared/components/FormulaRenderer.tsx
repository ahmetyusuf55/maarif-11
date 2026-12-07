import katex from 'katex';
import { useEffect, useRef } from 'react';

interface FormulaRendererProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function FormulaRenderer({
  latex,
  displayMode = false,
  className = '',
}: FormulaRendererProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) {
      return;
    }
    try {
      katex.render(latex, el, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      el.textContent = latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      ref={containerRef}
      className={`${displayMode ? 'block overflow-x-auto py-1' : 'inline-block align-middle'} ${className}`}
    />
  );
}
