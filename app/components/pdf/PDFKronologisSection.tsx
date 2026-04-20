'use client';

import { FormData } from '@/app/types';
import { SECTION_5_PLACEHOLDER } from '@/app/utils/constants';
import { getInstitutionNarrations } from '@/app/utils/institutionTemplates';

interface PDFKronologisSectionProps {
  data: FormData;
}

export function PDFKronologisSection({ data }: PDFKronologisSectionProps) {
  const institutionText = getInstitutionNarrations(data.institusiTerlibat);
  const displayText = institutionText || SECTION_5_PLACEHOLDER;

  return (
    <div className="mb-6" style={{ fontFamily: 'Times New Roman, serif', fontSize: '11pt' }}>
      <h3 className="font-bold mb-3 text-sm">4. KRONOLOGI DAN PERAN LEMBAGA TERKAIT</h3>

      <div className="text-justify text-xs leading-relaxed space-y-3">
        {displayText.split('\n\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
