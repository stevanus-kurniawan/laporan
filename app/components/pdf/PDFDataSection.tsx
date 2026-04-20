'use client';

import { FormData } from '@/app/types';
import { INSTITUTIONS } from '@/app/utils/constants';
import { formatIndonesianDateTime } from '@/app/utils/pdfFormat';

interface PDFDataSectionProps {
  data: FormData;
}

export function PDFDataSection({ data }: PDFDataSectionProps) {
  const luasLabel =
    typeof data.luas === 'number' && data.luas > 0 ? `${data.luas.toLocaleString('id-ID')} m²` : '—';

  return (
    <div className="mb-6" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <h3 className="font-bold mb-3 text-sm">1. DATA INFORMATIF INSIDEN</h3>

      <div className="mb-4">
        <h4 className="font-bold text-xs mb-2">1.1 Informasi Umum</h4>
        <table className="w-full text-xs border-collapse border border-black">
          <tbody>
            <tr>
              <td className="border border-black p-2 w-40 font-bold">Waktu Kejadian</td>
              <td className="border border-black p-2">{formatIndonesianDateTime(data.waktuKejadian)}</td>
            </tr>
            <tr>
              <td className="border border-black p-2 font-bold">Penyebab</td>
              <td className="border border-black p-2">{data.penyebab || '—'}</td>
            </tr>
            <tr>
              <td className="border border-black p-2 font-bold">Luas Area</td>
              <td className="border border-black p-2">{luasLabel}</td>
            </tr>
            <tr>
              <td className="border border-black p-2 font-bold">Koordinat GPS</td>
              <td className="border border-black p-2">{data.koordinat?.trim() || '—'}</td>
            </tr>
            <tr>
              <td className="border border-black p-2 font-bold">Obyek Terdampak</td>
              <td className="border border-black p-2">{data.obyekTerbakar || '—'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div>
        <h4 className="font-bold text-xs mb-2">1.2 Data Dampak</h4>
        <table className="w-full text-xs border-collapse border border-black">
          <thead>
            <tr>
              <th className="border border-black p-2 font-bold">Kategori</th>
              <th className="border border-black p-2 font-bold">KK</th>
              <th className="border border-black p-2 font-bold">Jiwa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-black p-2 font-bold">Terdampak</td>
              <td className="border border-black p-2 text-right">{data.jumlahTerdampak.kk || '0'}</td>
              <td className="border border-black p-2 text-right">{data.jumlahTerdampak.jiwa || '0'}</td>
            </tr>
            <tr>
              <td className="border border-black p-2 font-bold">Pengungsi</td>
              <td className="border border-black p-2 text-right">{data.jumlahPengungsi.kk || '0'}</td>
              <td className="border border-black p-2 text-right">{data.jumlahPengungsi.jiwa || '0'}</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-2 text-xs">
          <span className="font-bold">Lokasi pengungsian:</span>{' '}
          {data.lokasiPengungsian?.trim() || '—'}
        </p>
      </div>

      <div>
        <h4 className="mb-2 text-xs font-bold">1.3 Unsur Terlibat / Lembaga Terkait</h4>
        <table className="w-full border-collapse border border-black text-xs">
          <thead>
            <tr>
              <th className="border border-black p-2 text-left font-bold">Lembaga</th>
              <th className="border border-black p-2 text-center font-bold w-24">Terlibat</th>
            </tr>
          </thead>
          <tbody>
            {INSTITUTIONS.map((name) => (
              <tr key={name}>
                <td className="border border-black p-2">{name}</td>
                <td className="border border-black p-2 text-center font-semibold">
                  {data.institusiTerlibat.includes(name) ? 'Ya' : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
