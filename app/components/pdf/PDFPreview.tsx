'use client';

import { FormData } from '@/app/types';
import { PDFHeader } from '@/app/components/pdf/PDFHeader';
import { PDFIntro } from '@/app/components/pdf/PDFIntro';
import { PDFDataSection } from '@/app/components/pdf/PDFDataSection';
import { PDFLogistikSection } from '@/app/components/pdf/PDFLogistikSection';
import { PDFNarasiSection } from '@/app/components/pdf/PDFNarasiSection';
import { PDFKronologisSection } from '@/app/components/pdf/PDFKronologisSection';
import { PDFMediaSection } from '@/app/components/pdf/PDFMediaSection';
import { PDFFooter } from '@/app/components/pdf/PDFFooter';

interface PDFPreviewProps {
  data: FormData;
}

export const PDFPreview = ({ data }: PDFPreviewProps) => {
  return (
    <div
      id="pdf-content"
      className="pdf-export-root overflow-auto bg-white text-[11pt] leading-relaxed text-black"
      style={{
        boxSizing: 'border-box',
        width: '210mm',
        maxWidth: '210mm',
        minHeight: '297mm',
        margin: '0 auto',
        /* mm padding so total width stays within A4 when html2pdf uses full page width */
        padding: '10mm 12mm',
        fontFamily: "'Times New Roman', Times, serif",
        color: '#0a0a0a',
        backgroundColor: '#ffffff',
      }}
    >
      <PDFHeader data={data} />
      <PDFIntro data={data} />
      <PDFDataSection data={data} />
      <PDFLogistikSection data={data} />
      <PDFNarasiSection />
      <PDFKronologisSection data={data} />
      <PDFMediaSection data={data} />
      <PDFFooter kota={data.kota} />
    </div>
  );
};
