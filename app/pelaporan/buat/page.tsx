'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileSearch } from 'lucide-react';
import { FormContainer } from '@/app/components/form/FormContainer';
import { Button } from '@/components/ui/button';
import { usePelaporanForm } from '@/app/pelaporan/buat/form-context';

export default function BuatPelaporanFormPage() {
  const { formData, onChange } = usePelaporanForm();

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-zinc-200/80 bg-white/90 px-3 py-4 sm:px-5 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl">Formulir Kaji Cepat</h1>
            <p className="text-sm leading-relaxed text-zinc-600">
              Lengkapi bidang di bawah. Buka halaman pratinjau untuk melihat dokumen dan mengunduh PDF.
            </p>
          </div>
          <Button asChild className="w-full shrink-0 gap-2 sm:w-auto" size="default">
            <Link href="/pelaporan/buat/preview">
              <FileSearch className="size-4" />
              Lihat pratinjau PDF
            </Link>
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-300/80 bg-white p-4 shadow-sm sm:p-6"
        >
          <FormContainer data={formData} onChange={onChange} />
        </motion.div>
      </div>
    </main>
  );
}
