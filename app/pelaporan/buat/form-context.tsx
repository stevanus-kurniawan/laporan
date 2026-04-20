'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { FormData } from '@/app/types';

/** `datetime-local` value in the user's local timezone (not UTC via toISOString). */
function toDatetimeLocalValue(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export const initialFormData: FormData = {
  nomor: '',
  kota: '',
  alamat: '',
  kelurahan: '',
  kecamatan: '',
  waktuKejadian: '',
  penyebab: '',
  luas: 0,
  koordinat: '',
  obyekTerbakar: '',
  jumlahTerdampak: { kk: 0, jiwa: 0 },
  jumlahPengungsi: { kk: 0, jiwa: 0 },
  lokasiPengungsian: '',
  logistikData: [],
  institusiTerlibat: [],
  photos: [],
};

type PelaporanFormContextValue = {
  formData: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
};

const PelaporanFormContext = createContext<PelaporanFormContextValue | null>(null);

export function PelaporanFormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  useEffect(() => {
    setFormData((prev) =>
      prev.waktuKejadian ? prev : { ...prev, waktuKejadian: toDatetimeLocalValue(new Date()) }
    );
  }, []);

  const onChange = useCallback((field: keyof FormData, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const value = useMemo(() => ({ formData, onChange }), [formData, onChange]);

  return <PelaporanFormContext.Provider value={value}>{children}</PelaporanFormContext.Provider>;
}

export function usePelaporanForm(): PelaporanFormContextValue {
  const ctx = useContext(PelaporanFormContext);
  if (!ctx) {
    throw new Error('usePelaporanForm must be used within PelaporanFormProvider');
  }
  return ctx;
}
