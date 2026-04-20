'use client';

import { FormData } from '@/app/types';
import { formatLogistikDate } from '@/app/utils/pdfFormat';

interface PDFLogistikSectionProps {
  data: FormData;
}

export function PDFLogistikSection({ data }: PDFLogistikSectionProps) {
  return (
    <div className="mb-6 break-inside-avoid" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <h3 className="mb-3 text-sm font-bold">2. DATA LOGISTIK/BANTUAN</h3>

      <table className="w-full border-collapse border border-black text-xs">
        <thead>
          <tr>
            <th className="border border-black p-2 font-bold">Tanggal</th>
            <th className="border border-black p-2 font-bold">Asal Bantuan</th>
            <th className="border border-black p-2 font-bold">Jenis Bantuan</th>
            <th className="border border-black p-2 font-bold">Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {data.logistikData.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="border border-black p-2 text-center italic"
                style={{ color: '#525252' }}
              >
                Belum ada entri logistik/bantuan.
              </td>
            </tr>
          ) : (
            data.logistikData.map((row) => (
              <tr key={row.id}>
                <td className="border border-black p-2">{formatLogistikDate(row.hari)}</td>
                <td className="border border-black p-2">{row.asalBantuan?.trim() || '—'}</td>
                <td className="border border-black p-2">{row.jenisBantuan?.trim() || '—'}</td>
                <td className="border border-black p-2 text-right tabular-nums">
                  {typeof row.jumlah === 'number' ? row.jumlah.toLocaleString('id-ID') : '—'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
