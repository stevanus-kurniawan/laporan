'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, FileEdit, FileSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PelaporanFormProvider } from './form-context';

const FORM_HREF = '/pelaporan/buat';
const PREVIEW_HREF = '/pelaporan/buat/preview';

function BuatSubNav() {
  const pathname = usePathname();
  const onForm = pathname === FORM_HREF;
  const onPreview = pathname === PREVIEW_HREF;

  return (
    <header className="sticky top-0 z-20 shrink-0 border-b border-zinc-200/90 bg-white/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3 lg:px-6">
        <Button variant="outline" size="sm" className="w-fit gap-2 border-zinc-300 bg-white shadow-xs" asChild>
          <Link href="/">
            <ArrowLeft className="size-4 shrink-0" />
            <span className="sm:hidden">Beranda</span>
            <span className="hidden sm:inline">Data laporan</span>
          </Link>
        </Button>

        <nav
          className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-end"
          aria-label="Pelaporan"
        >
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-none sm:gap-2">
            <Button
              asChild
              size="sm"
              variant={onForm ? 'default' : 'outline'}
              className={cn('gap-2', onForm && 'shadow-sm')}
            >
              <Link href={FORM_HREF}>
                <FileEdit className="size-4 shrink-0" />
                Formulir
              </Link>
            </Button>
            <Button
              asChild
              size="sm"
              variant={onPreview ? 'default' : 'outline'}
              className={cn('gap-2', onPreview && 'shadow-sm')}
            >
              <Link href={PREVIEW_HREF}>
                <FileSearch className="size-4 shrink-0" />
                Pratinjau PDF
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function PelaporanBuatShell({ children }: { children: React.ReactNode }) {
  return (
    <PelaporanFormProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex min-h-dvh flex-col bg-zinc-200/80"
      >
        <BuatSubNav />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </motion.div>
    </PelaporanFormProvider>
  );
}
