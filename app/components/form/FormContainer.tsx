'use client';

import { FormData } from '@/app/types';
import { HeaderSection } from './HeaderSection';
import { TimeSection } from './TimeSection';
import { DetailSection } from './DetailSection';
import { DampakSection } from './DampakSection';
import { LogistikTable } from './LogistikTable';
import { InstitusiChecklist } from './InstitusiChecklist';
import { MediaUpload } from './MediaUpload';

interface FormContainerProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function FormContainer({ data, onChange }: FormContainerProps) {
  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-1 border-b border-zinc-200 pb-6">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Formulir Kaji Cepat</h2>
        <p className="text-sm text-zinc-600">
          Lengkapi bidang di bawah; pratinjau dokumen di panel kanan memperbarui secara langsung.
        </p>
      </div>

      <HeaderSection data={data} onChange={onChange} />
      <TimeSection data={data} onChange={onChange} />
      <DetailSection data={data} onChange={onChange} />
      <DampakSection data={data} onChange={onChange} />
      <LogistikTable data={data} onChange={onChange} />
      <InstitusiChecklist data={data} onChange={onChange} />
      <MediaUpload data={data} onChange={onChange} />
    </div>
  );
}
