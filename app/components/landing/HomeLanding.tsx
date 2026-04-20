'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { FileText, Plus, Search } from 'lucide-react';
import type { LaporanListItem, LaporanStatus } from '@/app/types/laporan';
import { loadReports } from '@/lib/laporan-list-storage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

function formatDateTime(iso: string): string {
  try {
    return format(parseISO(iso), 'd MMM yyyy, HH:mm', { locale: localeId });
  } catch {
    return iso;
  }
}

function statusLabel(s: LaporanStatus): string {
  return s === 'draft' ? 'Draft' : 'Terkirim';
}

export function HomeLanding() {
  const [rows, setRows] = useState<LaporanListItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [kotaFilter, setKotaFilter] = useState<string>('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');

  useEffect(() => {
    setRows(loadReports());
  }, []);

  const kotaOptions = useMemo(() => {
    const set = new Set(rows.map((r) => r.kota).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
  }, [rows]);

  const applySearch = useCallback(() => {
    setAppliedQuery(searchInput.trim());
  }, [searchInput]);

  const filtered = useMemo(() => {
    const q = appliedQuery.toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (kotaFilter !== 'all' && r.kota !== kotaFilter) return false;
      if (!q) return true;
      const hay = `${r.nomor} ${r.ringkasan} ${r.lokasi} ${r.kota}`.toLowerCase();
      return hay.includes(q);
    });
  }, [rows, statusFilter, kotaFilter, appliedQuery]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-screen bg-gradient-to-b from-zinc-100 to-background"
    >
      <header className="border-b border-border/80 bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-muted-foreground">
            <FileText className="size-5 shrink-0 text-foreground/80" />
            <span className="text-sm font-medium tracking-wide uppercase">Kaji Cepat</span>
          </div>
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Ringkasan pelaporan cepat
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="shadow-md">
          <CardHeader className="border-b border-border/60 pb-6">
            <div>
              <CardTitle className="text-xl">Data laporan</CardTitle>
            </div>
            <CardAction>
              <Button asChild className="gap-2">
                <Link href="/pelaporan/buat">
                  <Plus className="size-4" />
                  Pelaporan baru
                </Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end">
              <div className="grid w-full gap-2 sm:max-w-[200px]">
                <Label htmlFor="filter-status">Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger id="filter-status" className="w-full min-w-0">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="terkirim">Terkirim</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid w-full gap-2 sm:max-w-[220px]">
                <Label htmlFor="filter-kota">Kota / wilayah</Label>
                <Select value={kotaFilter} onValueChange={setKotaFilter}>
                  <SelectTrigger id="filter-kota" className="w-full min-w-0">
                    <SelectValue placeholder="Wilayah" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua wilayah</SelectItem>
                    {kotaOptions.map((k) => (
                      <SelectItem key={k} value={k}>
                        {k}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid min-w-0 flex-1 gap-2 lg:min-w-[280px]">
                <Label htmlFor="search-laporan">Cari</Label>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <Input
                    id="search-laporan"
                    placeholder="Nomor, ringkasan, atau lokasi…"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') applySearch();
                    }}
                    className="sm:min-w-0 sm:flex-1"
                  />
                  <Button type="button" variant="secondary" className="shrink-0 gap-2 sm:w-auto" onClick={applySearch}>
                    <Search className="size-4" />
                    Cari
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border/80">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Nomor</TableHead>
                    <TableHead className="min-w-[160px]">Ringkasan</TableHead>
                    <TableHead className="hidden md:table-cell">Lokasi</TableHead>
                    <TableHead className="hidden sm:table-cell">Waktu kejadian</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden lg:table-cell">Diperbarui</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-28 text-center text-muted-foreground">
                        Tidak ada data yang cocok. Ubah filter atau kata kunci, lalu tekan Cari.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium tabular-nums">{r.nomor}</TableCell>
                        <TableCell className="max-w-[220px] truncate text-muted-foreground md:max-w-none">
                          {r.ringkasan}
                        </TableCell>
                        <TableCell className="hidden max-w-[200px] truncate text-muted-foreground md:table-cell">
                          {r.lokasi}
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">
                          {formatDateTime(r.waktuKejadian)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={r.status === 'draft' ? 'secondary' : 'default'}>{statusLabel(r.status)}</Badge>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground lg:table-cell">
                          {formatDateTime(r.diperbarui)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm" asChild>
                            <Link href="/pelaporan/buat">Buka</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </motion.div>
  );
}
