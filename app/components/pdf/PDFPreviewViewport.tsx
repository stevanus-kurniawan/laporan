'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { FormData } from '@/app/types';
import { PDFPreview } from '@/app/components/pdf/PDFPreview';

interface PDFPreviewViewportProps {
  data: FormData;
}

/**
 * Fits the A4 PDF preview to the container width (no horizontal pan).
 * Transform is applied only to ancestors of `#pdf-content`; export still targets the full-layout node.
 */
export function PDFPreviewViewport({ data }: PDFPreviewViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  /** Approx. A4 @ 96dpi until first measure avoids a 1px layout flash. */
  const [layout, setLayout] = useState({ scale: 1, docW: 794, docH: 1123 });

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const pdf = document.getElementById('pdf-content');
      if (!pdf) return;

      const cw = container.getBoundingClientRect().width;
      const dw = Math.max(1, pdf.scrollWidth);
      const dh = Math.max(1, pdf.scrollHeight);
      const s = Math.max(0.15, Math.min(3, cw / dw));

      setLayout((prev) =>
        prev.scale === s && prev.docW === dw && prev.docH === dh ? prev : { scale: s, docW: dw, docH: dh }
      );
    };

    measure();

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(measure);
    });
    ro.observe(container);

    const pdf = document.getElementById('pdf-content');
    if (pdf) ro.observe(pdf);

    return () => ro.disconnect();
  }, [data]);

  const { scale, docW, docH } = layout;
  const frameH = docH * scale;

  return (
    <div ref={containerRef} className="w-full max-w-full">
      <div className="relative mx-auto w-full overflow-hidden rounded-lg bg-white" style={{ height: frameH }}>
        <div
          className="absolute left-1/2 top-0 will-change-transform"
          style={{
            width: docW,
            height: docH,
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: 'top center',
          }}
        >
          <PDFPreview data={data} />
        </div>
      </div>
    </div>
  );
}
