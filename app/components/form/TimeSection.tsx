'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormData } from '@/app/types';

const field =
  'h-10 rounded-xl border border-zinc-300 bg-white text-zinc-900 shadow-sm transition-colors placeholder:text-zinc-400 focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 hover:border-zinc-400';

interface TimeSectionProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function TimeSection({ data, onChange }: TimeSectionProps) {
  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Waktu Kejadian</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="waktuKejadian" className="text-xs font-medium text-zinc-600">
          Tanggal dan waktu
        </Label>
        <Input
          id="waktuKejadian"
          type="datetime-local"
          value={data.waktuKejadian}
          onChange={(e) => onChange('waktuKejadian', e.target.value)}
          className={field}
        />
      </div>
    </div>
  );
}
