'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormData } from '@/app/types';

const field =
  'h-10 rounded-xl border border-zinc-300 bg-white text-zinc-900 shadow-sm transition-colors placeholder:text-zinc-400 focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 hover:border-zinc-400';

interface HeaderSectionProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function HeaderSection({ data, onChange }: HeaderSectionProps) {
  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Informasi Dasar</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="nomor" className="text-xs font-medium text-zinc-600">
          Nomor Laporan
        </Label>
        <Input
          id="nomor"
          placeholder="Contoh: BPBD/2026/001"
          value={data.nomor}
          onChange={(e) => onChange('nomor', e.target.value)}
          className={field}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="kota" className="text-xs font-medium text-zinc-600">
          Kota
        </Label>
        <Input
          id="kota"
          placeholder="Nama kota / kabupaten"
          value={data.kota}
          onChange={(e) => onChange('kota', e.target.value)}
          className={field}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="alamat" className="text-xs font-medium text-zinc-600">
          Lokasi Kejadian
        </Label>
        <Input
          id="alamat"
          placeholder="Alamat lengkap kejadian"
          value={data.alamat}
          onChange={(e) => onChange('alamat', e.target.value)}
          className={field}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="kelurahan" className="text-xs font-medium text-zinc-600">
            Kelurahan
          </Label>
          <Input
            id="kelurahan"
            placeholder="Kelurahan"
            value={data.kelurahan}
            onChange={(e) => onChange('kelurahan', e.target.value)}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="kecamatan" className="text-xs font-medium text-zinc-600">
            Kecamatan
          </Label>
          <Input
            id="kecamatan"
            placeholder="Kecamatan"
            value={data.kecamatan}
            onChange={(e) => onChange('kecamatan', e.target.value)}
            className={field}
          />
        </div>
      </div>
    </div>
  );
}
