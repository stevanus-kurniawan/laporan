'use client';

import { SECTION_3_PLACEHOLDER } from '@/app/utils/constants';

export function PDFNarasiSection() {
  return (
    <div className="mb-6" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <h3 className="font-bold mb-3 text-sm">3. PENDAMPINGAN DAN DUKUNGAN</h3>

      <p className="text-justify text-xs leading-relaxed">
        {SECTION_3_PLACEHOLDER}
      </p>
    </div>
  );
}
