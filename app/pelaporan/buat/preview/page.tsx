'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileEdit } from 'lucide-react';
import { PDFPreviewViewport } from '@/app/components/pdf/PDFPreviewViewport';
import { Button } from '@/components/ui/button';
import { usePelaporanForm } from '@/app/pelaporan/buat/form-context';

const ExportButton = dynamic(
  () => import('@/app/components/shared/ExportButton').then((mod) => ({ default: mod.ExportButton })),
  { ssr: false }
);

export default function BuatPelaporanPreviewPage() {
  const { formData } = usePelaporanForm();

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-zinc-200/80 bg-white/90 px-3 py-4 sm:px-5 lg:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-1">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl">Pratinjau dokumen</h1>
            <p className="text-sm leading-relaxed text-zinc-600">
              Tampilan memperbarui dari data formulir. Perlu ubah isi? Kembali ke halaman formulir.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-end lg:w-auto lg:shrink-0">
            <Button asChild variant="outline" className="w-full gap-2 sm:w-auto" size="default">
              <Link href="/pelaporan/buat">
                <FileEdit className="size-4" />
                Edit formulir
              </Link>
            </Button>
            <ExportButton reportNumber={formData.nomor} className="w-full sm:min-w-[220px] sm:max-w-xs" />
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto bg-zinc-100/90 px-2 py-4 sm:px-4 sm:py-6 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="mx-auto w-full max-w-6xl px-1 pb-8 sm:px-2 lg:px-4"
        >
          <div className="w-full max-w-full rounded-2xl border border-zinc-300/90 bg-zinc-50/80 p-2 shadow-sm sm:p-4">
            <div className="rounded-xl bg-zinc-200/50 p-2 sm:p-3">
              <PDFPreviewViewport data={formData} />
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
