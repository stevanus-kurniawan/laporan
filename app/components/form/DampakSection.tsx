'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormData } from '@/app/types';

const field =
  'h-10 rounded-xl border border-zinc-300 bg-white text-zinc-900 shadow-sm transition-colors placeholder:text-zinc-400 focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 hover:border-zinc-400';

interface DampakSectionProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function DampakSection({ data, onChange }: DampakSectionProps) {
  const handleTerdampakChange = (field: 'kk' | 'jiwa', value: number) => {
    onChange('jumlahTerdampak', {
      ...data.jumlahTerdampak,
      [field]: value,
    });
  };

  const handlePengungsiChange = (field: 'kk' | 'jiwa', value: number) => {
    onChange('jumlahPengungsi', {
      ...data.jumlahPengungsi,
      [field]: value,
    });
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Data Dampak</h3>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="terdampak-kk" className="text-xs font-medium text-zinc-600">
            Jumlah terdampak (KK)
          </Label>
          <Input
            id="terdampak-kk"
            type="number"
            min={0}
            placeholder="0"
            value={data.jumlahTerdampak.kk || ''}
            onChange={(e) => handleTerdampakChange('kk', parseFloat(e.target.value) || 0)}
            className={field}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="terdampak-jiwa" className="text-xs font-medium text-zinc-600">
            Jumlah terdampak (jiwa)
          </Label>
          <Input
            id="terdampak-jiwa"
            type="number"
            min={0}
            placeholder="0"
            value={data.jumlahTerdampak.jiwa || ''}
            onChange={(e) => handleTerdampakChange('jiwa', parseFloat(e.target.value) || 0)}
            className={field}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="pengungsi-kk" className="text-xs font-medium text-zinc-600">
            Jumlah pengungsi (KK)
          </Label>
          <Input
            id="pengungsi-kk"
            type="number"
            min={0}
            placeholder="0"
            value={data.jumlahPengungsi.kk || ''}
            onChange={(e) => handlePengungsiChange('kk', parseFloat(e.target.value) || 0)}
            className={field}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pengungsi-jiwa" className="text-xs font-medium text-zinc-600">
            Jumlah pengungsi (jiwa)
          </Label>
          <Input
            id="pengungsi-jiwa"
            type="number"
            min={0}
            placeholder="0"
            value={data.jumlahPengungsi.jiwa || ''}
            onChange={(e) => handlePengungsiChange('jiwa', parseFloat(e.target.value) || 0)}
            className={field}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lokasiPengungsian" className="text-xs font-medium text-zinc-600">
          Lokasi pengungsian
        </Label>
        <Input
          id="lokasiPengungsian"
          placeholder="Alamat lokasi pengungsian"
          value={data.lokasiPengungsian}
          onChange={(e) => onChange('lokasiPengungsian', e.target.value)}
          className={field}
        />
      </div>
    </div>
  );
}
