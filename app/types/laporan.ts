export type LaporanStatus = 'draft' | 'terkirim';

export interface LaporanListItem {
  id: string;
  nomor: string;
  ringkasan: string;
  lokasi: string;
  kota: string;
  waktuKejadian: string;
  status: LaporanStatus;
  diperbarui: string;
}
