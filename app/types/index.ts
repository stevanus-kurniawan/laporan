export interface LogistikRow {
  id: string;
  hari: string; // Date as ISO string
  asalBantuan: string;
  jenisBantuan: string;
  jumlah: number;
}

export interface JumlahData {
  kk: number;
  jiwa: number;
}

export interface FormData {
  nomor: string;
  kota: string;
  alamat: string;
  kelurahan: string;
  kecamatan: string;
  waktuKejadian: string; // ISO date string
  penyebab: string;
  luas: number;
  koordinat: string;
  obyekTerbakar: string;
  jumlahTerdampak: JumlahData;
  jumlahPengungsi: JumlahData;
  lokasiPengungsian: string;
  logistikData: LogistikRow[];
  institusiTerlibat: string[];
  photos: { id: string; dataUrl: string }[];
}

export interface Photo {
  id: string;
  dataUrl: string;
}
