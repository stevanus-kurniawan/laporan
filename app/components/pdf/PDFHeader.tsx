'use client';

import { FormData } from '@/app/types';

interface PDFHeaderProps {
  data: FormData;
}

export function PDFHeader({ data }: PDFHeaderProps) {
  return (
    <div className="mb-6 border-b-4 border-black pb-4">
      <table className="w-full text-xs" style={{ fontFamily: 'Times New Roman, serif' }}>
        <tbody>
          <tr>
            <td className="align-top w-1/3">
              <div className="font-bold">Kepada :</div>
              <div>Dinas Penanggulangan Bencana</div>
              <div>dan Perlindungan Masyarakat</div>
              <div>Provinsi DKI Jakarta</div>
            </td>
            <td className="align-top w-1/3 text-center">
              <div className="font-bold">KAJI CEPAT</div>
              <div className="text-xs">(Rapid Assessment)</div>
              <div className="mt-2">Laporan No. : {data.nomor || '—'}</div>
            </td>
            <td className="align-top w-1/3 text-right">
              <div className="font-bold">Dari :</div>
              <div>Satuan Penanggulangan Bencana</div>
              <div>{data.kota?.trim() || '—'}</div>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="grid grid-cols-3 gap-4 mt-4 text-xs" style={{ fontFamily: 'Times New Roman, serif' }}>
        <div>
          <span className="font-bold">Sifat :</span> Lampiran Laporan Insiden
        </div>
        <div></div>
        <div className="text-right">
          <span className="font-bold">Hal :</span> Hasil Kaji Cepat Insiden
        </div>
      </div>
    </div>
  );
}
