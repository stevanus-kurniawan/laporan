'use client';

import { FormData } from '@/app/types';
import { STATIC_INTRO_TEXT_LEAD } from '@/app/utils/constants';
import { formatIndonesianDateOnly } from '@/app/utils/pdfFormat';

interface PDFIntroProps {
  data: FormData;
}

export function PDFIntro({ data }: PDFIntroProps) {

  const kotaDisplay = data.kota?.trim() || '—';
  const addr = data.alamat?.trim() || 'Lokasi';
  const locality = [data.kelurahan?.trim(), data.kecamatan?.trim()].filter(Boolean).join(' ');
  const locationLine = locality ? `${addr}, ${locality}, ${kotaDisplay}` : `${addr}, ${kotaDisplay}`;

  return (
    <div className="mb-6" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt', lineHeight: '1.5' }}>
      <p className="mb-3 text-justify">
        {STATIC_INTRO_TEXT_LEAD}
        {kotaDisplay}.
      </p>

      <p className="mb-3 text-justify">
        Berikut ini adalah ringkasan data awal hasil Kaji Cepat yang dilakukan pada{' '}
        <span className="font-bold">{formatIndonesianDateOnly(data.waktuKejadian)}</span> di lokasi{' '}
        <span className="font-bold">{locationLine}</span>
        .
      </p>
    </div>
  );
}
