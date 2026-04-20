'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { FormData } from '@/app/types';
import { INSTITUTIONS } from '@/app/utils/constants';

interface InstitusiChecklistProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

function institutionDomId(name: string): string {
  return `inst-${name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`;
}

export function InstitusiChecklist({ data, onChange }: InstitusiChecklistProps) {
  const handleToggle = (institution: string) => {
    const updated = data.institusiTerlibat.includes(institution)
      ? data.institusiTerlibat.filter((i) => i !== institution)
      : [...data.institusiTerlibat, institution];
    onChange('institusiTerlibat', updated);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Unsur Terlibat/Lembaga Terkait</h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {INSTITUTIONS.map((institution) => {
          const cid = institutionDomId(institution);
          return (
            <div key={institution} className="flex items-center gap-2.5">
              <Checkbox
                id={cid}
                checked={data.institusiTerlibat.includes(institution)}
                onCheckedChange={() => handleToggle(institution)}
                className="border-zinc-300"
              />
              <Label htmlFor={cid} className="cursor-pointer text-sm font-normal text-zinc-800">
                {institution}
              </Label>
            </div>
          );
        })}
      </div>
    </div>
  );
}
