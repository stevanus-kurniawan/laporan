import type { ReactNode } from 'react';
import { PelaporanBuatShell } from '@/app/pelaporan/buat/PelaporanBuatShell';

export default function PelaporanBuatLayout({ children }: { children: ReactNode }) {
  return <PelaporanBuatShell>{children}</PelaporanBuatShell>;
}
