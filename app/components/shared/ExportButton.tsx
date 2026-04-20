'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { preparePdfCloneForHtml2Canvas } from '@/lib/prepare-pdf-clone-for-html2canvas';
import { cn } from '@/lib/utils';

interface ExportButtonProps {
  reportNumber?: string;
  className?: string;
}

export function ExportButton({ reportNumber, className }: ExportButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleExport = async () => {
    setIsLoading(true);
    try {
      const { default: html2pdf } = await import('html2pdf.js');

      const element = document.getElementById('pdf-content');
      if (!element) {
        console.error('[v0] PDF content element not found');
        return;
      }

      const filename = `Kaji_Cepat_${reportNumber || 'Laporan'}_${new Date().toISOString().split('T')[0]}.pdf`;

      /**
       * html2pdf builds a capture container = page inner width (A4 minus horizontal margins).
       * If #pdf-content is wider than that, the right side is clipped. Use 0 PDF margins and
       * keep margins as padding inside #pdf-content (border-box 210mm).
       */
      const w = Math.max(1, Math.ceil(element.scrollWidth));
      const h = Math.max(1, Math.ceil(element.scrollHeight));

      const options = {
        margin: [0, 0, 0, 0],
        filename,
        image: { type: 'jpeg', quality: 0.92 },
        html2canvas: {
          scale: 1.25,
          useCORS: true,
          logging: false,
          allowTaint: true,
          backgroundColor: '#ffffff',
          width: w,
          height: h,
          windowWidth: w,
          windowHeight: h,
          /**
           * `foreignObjectRendering: true` enables `copyStyles` in html2canvas and re-injects lab()/oklch().
           * Keep default `false`.
           *
           * Snapshot computed styles, strip author sheets in the clone, then inline sRGB-safe values.
           */
          onclone: (clonedDoc, cloneRoot) => {
            preparePdfCloneForHtml2Canvas(clonedDoc, cloneRoot);
          },
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      };

      // Use the live DOM node: a detached clone often breaks html2canvas layout/fonts.
      await html2pdf().set(options).from(element).save();
    } catch (error) {
      console.error('[v0] Error exporting PDF:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleExport}
      disabled={isLoading}
      className={cn(
        'gap-2 w-full rounded-xl border-0 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white shadow-md shadow-blue-900/25 transition hover:from-sky-500 hover:via-blue-500 hover:to-indigo-500 hover:shadow-lg disabled:opacity-50',
        className
      )}
    >
      <Download className="h-4 w-4" />
      {isLoading ? 'Memproses...' : 'Unduh PDF'}
    </Button>
  );
}
