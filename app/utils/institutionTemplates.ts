export const institutionNarrations: Record<string, string> = {
  Damkar: `Dinas Kebakaran dan Penyelamatan (Damkar) telah melakukan operasi penyelamatan dan pemadaman kebakaran dengan mengerahkan seluruh personel dan peralatan yang tersedia. Tim Damkar bekerja sama dengan institusi lain untuk memastikan evakuasi masyarakat berjalan dengan aman.`,
  BPBD: `Badan Penanggulangan Bencana Daerah (BPBD) telah mengkoordinasikan seluruh upaya tanggap darurat dan melakukan pendataan dampak insiden. BPBD juga memastikan distribusi bantuan kemanusiaan kepada masyarakat terdampak.`,
  'Satpol PP': `Satuan Polisi Pamong Praja (Satpol PP) telah melakukan pengamanan area insiden dan membantu evakuasi masyarakat. Satpol PP juga bertugas mengatur lalu lintas dan menjaga ketertiban publik selama operasi penanganan.`,
  TNI: `Tentara Nasional Indonesia (TNI) telah memberikan dukungan operasional dalam penyelamatan dan pengevakuasian masyarakat. Personel TNI juga membantu dalam upaya pemulihan dan rehabilitasi pasca-insiden.`,
  Polri: `Kepolisian Negara Republik Indonesia (Polri) telah melakukan pengamanan, investigasi, dan pengendalian lalu lintas di area insiden. Polri juga berkoordinasi dalam upaya evakuasi dan perlindungan masyarakat.`,
  'Dinas Sosial': `Dinas Sosial telah melakukan pendataan keluarga terdampak dan menyiapkan bantuan sosial sesuai dengan kebutuhan. Dinas Sosial juga mengidentifikasi kelompok rentan yang memerlukan perhatian khusus.`,
  'Dinas Kesehatan': `Dinas Kesehatan telah menyiapkan layanan kesehatan darurat dan melakukan screening kesehatan terhadap masyarakat terdampak. Tim kesehatan juga memberikan edukasi kesehatan dan penanganan psikologis kepada korban.`,
  'Dinas PU': `Dinas Pekerjaan Umum telah melakukan penilaian kerusakan infrastruktur dan menyiapkan rencana rekonstruksi jalan serta fasilitas publik yang rusak akibat insiden.`,
};

export function getInstitutionNarrations(selectedInstitutions: string[]): string {
  return selectedInstitutions
    .map((inst) => institutionNarrations[inst] || '')
    .filter((text) => text)
    .join('\n\n');
}
