'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FormData } from '@/app/types';
import { MapPin, Loader2 } from 'lucide-react';

const field =
  'h-10 rounded-xl border border-zinc-300 bg-white text-zinc-900 shadow-sm transition-colors placeholder:text-zinc-400 focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/20 hover:border-zinc-400';

interface DetailSectionProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function DetailSection({ data, onChange }: DetailSectionProps) {
  const [locating, setLocating] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        onChange('koordinat', `${lat}, ${lng}`);
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 12_000, maximumAge: 0 }
    );
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Detail Kejadian</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="penyebab" className="text-xs font-medium text-zinc-600">
          Penyebab kejadian
        </Label>
        <Input
          id="penyebab"
          placeholder="Deskripsi singkat penyebab"
          value={data.penyebab}
          onChange={(e) => onChange('penyebab', e.target.value)}
          className={field}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="luas" className="text-xs font-medium text-zinc-600">
            Luas area (m²)
          </Label>
          <Input
            id="luas"
            type="number"
            min={0}
            step="any"
            placeholder="0"
            value={data.luas || ''}
            onChange={(e) => onChange('luas', parseFloat(e.target.value) || 0)}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="koordinat" className="text-xs font-medium text-zinc-600">
            Koordinat GPS
          </Label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <Input
              id="koordinat"
              placeholder="-6.123456, 106.789012"
              value={data.koordinat}
              onChange={(e) => onChange('koordinat', e.target.value)}
              className={`${field} min-w-0 flex-1`}
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleGetLocation}
              disabled={locating}
              title="Gunakan posisi perangkat saat ini"
              className="h-10 shrink-0 rounded-xl border-zinc-300 bg-zinc-50 px-3 text-zinc-800 shadow-sm transition-all hover:border-sky-400 hover:bg-sky-50 hover:text-sky-900 sm:px-4"
            >
              {locating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MapPin className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Get Current Location</span>
              <span className="sm:hidden">GPS</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="obyekTerbakar" className="text-xs font-medium text-zinc-600">
          Obyek terbakar / terdampak
        </Label>
        <Input
          id="obyekTerbakar"
          placeholder="Jenis obyek atau kerusakan utama"
          value={data.obyekTerbakar}
          onChange={(e) => onChange('obyekTerbakar', e.target.value)}
          className={field}
        />
      </div>
    </div>
  );
}
