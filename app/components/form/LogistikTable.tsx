'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormData, LogistikRow } from '@/app/types';
import { Plus, Trash2 } from 'lucide-react';

interface LogistikTableProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function LogistikTable({ data, onChange }: LogistikTableProps) {
  const handleAddRow = () => {
    const newRow: LogistikRow = {
      id: Date.now().toString(),
      hari: '',
      asalBantuan: '',
      jenisBantuan: '',
      jumlah: 0,
    };
    onChange('logistikData', [...data.logistikData, newRow]);
  };

  const handleDeleteRow = (id: string) => {
    onChange(
      'logistikData',
      data.logistikData.filter((row) => row.id !== id)
    );
  };

  const handleRowChange = (id: string, field: keyof LogistikRow, value: string | number) => {
    onChange(
      'logistikData',
      data.logistikData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
          <h3 className="text-base font-semibold text-zinc-900">Data Logistik/Bantuan</h3>
        </div>
        <Button type="button" size="sm" onClick={handleAddRow} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Tambah baris
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-200/90">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/80">
              <th className="w-28 px-2 py-2 text-left font-medium text-zinc-700">Tanggal</th>
              <th className="px-2 py-2 text-left font-medium text-zinc-700">Asal bantuan</th>
              <th className="w-40 px-2 py-2 text-left font-medium text-zinc-700">Jenis bantuan</th>
              <th className="w-24 px-2 py-2 text-right font-medium text-zinc-700">Jumlah</th>
              <th className="w-12 px-2 py-2 text-center font-medium text-zinc-700">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.logistikData.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-sm text-zinc-500">
                  Belum ada baris. Klik <span className="font-medium text-zinc-700">Tambah baris</span> untuk menambah
                  entri logistik.
                </td>
              </tr>
            ) : (
              data.logistikData.map((row) => (
                <tr key={row.id} className="border-b border-zinc-100 last:border-0">
                  <td className="px-2 py-2">
                    <Input
                      type="date"
                      value={row.hari}
                      onChange={(e) => handleRowChange(row.id, 'hari', e.target.value)}
                      className="h-9 rounded-lg border-zinc-300 text-zinc-900"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <Input
                      type="text"
                      placeholder="Asal"
                      value={row.asalBantuan}
                      onChange={(e) => handleRowChange(row.id, 'asalBantuan', e.target.value)}
                      className="h-9 rounded-lg border-zinc-300 text-zinc-900"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <Input
                      type="text"
                      placeholder="Jenis"
                      value={row.jenisBantuan}
                      onChange={(e) => handleRowChange(row.id, 'jenisBantuan', e.target.value)}
                      className="h-9 rounded-lg border-zinc-300 text-zinc-900"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <Input
                      type="number"
                      min={0}
                      placeholder="0"
                      value={row.jumlah || ''}
                      onChange={(e) =>
                        handleRowChange(row.id, 'jumlah', parseFloat(e.target.value) || 0)
                      }
                      className="h-9 rounded-lg border-zinc-300 text-right text-zinc-900"
                    />
                  </td>
                  <td className="px-2 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleDeleteRow(row.id)}
                      className="inline-flex rounded-md p-1.5 text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
                      aria-label="Hapus baris"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
