import type { LaporanListItem } from '@/app/types/laporan';

const STORAGE_KEY = 'laporan:daftar';

export function seedReports(): LaporanListItem[] {
  return [
    {
      id: 'demo-1',
      nomor: 'KC/BDG/2026/014',
      ringkasan: 'Kebakaran vegetasi di lahan terbuka',
      lokasi: 'Kel. Cicaheum, Kec. Bandung Kulon',
      kota: 'Bandung',
      waktuKejadian: '2026-04-12T08:30:00',
      status: 'terkirim',
      diperbarui: '2026-04-12T11:00:00',
    },
    {
      id: 'demo-2',
      nomor: 'KC/BDG/2026/015',
      ringkasan: 'Dampak angin kencang — pohon tumbang',
      lokasi: 'Kel. Sukajadi, Kec. Sukajadi',
      kota: 'Bandung',
      waktuKejadian: '2026-04-15T16:45:00',
      status: 'draft',
      diperbarui: '2026-04-15T17:20:00',
    },
    {
      id: 'demo-3',
      nomor: 'KC/JKT/2026/003',
      ringkasan: 'Banjir genangan permukaan jalan',
      lokasi: 'Kel. Cilandak Barat, Kec. Cilandak',
      kota: 'Jakarta Selatan',
      waktuKejadian: '2026-04-18T06:00:00',
      status: 'draft',
      diperbarui: '2026-04-18T06:30:00',
    },
  ];
}

export function loadReports(): LaporanListItem[] {
  if (typeof window === 'undefined') {
    return seedReports();
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initial = seedReports();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    const parsed = JSON.parse(raw) as LaporanListItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const initial = seedReports();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return parsed;
  } catch {
    const initial = seedReports();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
}
