'use client';

import { FormData } from '@/app/types';

interface PDFMediaSectionProps {
  data: FormData;
}

export function PDFMediaSection({ data }: PDFMediaSectionProps) {
  return (
    <div className="mb-6 break-inside-avoid" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <h3 className="mb-3 text-sm font-bold">5. MEDIA / DOKUMENTASI</h3>

      {data.photos.length === 0 ? (
        <p className="text-xs leading-relaxed text-justify">Tidak ada lampiran foto pada ringkasan ini.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {data.photos.map((photo) => (
            <div
              key={photo.id}
              className="border border-black p-1"
              style={{ backgroundColor: '#fafafa' }}
            >
              <img src={photo.dataUrl} alt="" className="h-28 w-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
