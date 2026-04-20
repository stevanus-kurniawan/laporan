import type { Metadata } from 'next';
import { HomeLanding } from '@/app/components/landing/HomeLanding';

export const metadata: Metadata = {
  title: 'Data laporan | Kaji Cepat',
  description: 'Daftar pelaporan kaji cepat: filter, cari, dan buat laporan baru.',
};

export default function Page() {
  return <HomeLanding />;
}
