'use client';

interface PDFFooterProps {
  kota?: string;
  submissionDate?: string;
}

export function PDFFooter({ kota, submissionDate }: PDFFooterProps) {
  const today = submissionDate || new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mt-8" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <div className="float-right text-center w-56">
        <p>
          {kota?.trim() || '—'}, {today}
        </p>
        <p className="mt-16 font-bold">Wardaya, S.Sos, M.Si</p>
        <p>NIP. 197808262005011001</p>
      </div>
      <div className="clear-both"></div>
    </div>
  );
}
