'use client';

import { FormData, Photo } from '@/app/types';
import { Upload, X } from 'lucide-react';

interface MediaUploadProps {
  data: FormData;
  onChange: (field: keyof FormData, value: unknown) => void;
}

export function MediaUpload({ data, onChange }: MediaUploadProps) {
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (!files?.length) return;

    const readOne = (file: File) =>
      new Promise<Photo>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            dataUrl: reader.result as string,
          });
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });

    try {
      const newPhotos = await Promise.all(Array.from(files, readOne));
      onChange('photos', [...data.photos, ...newPhotos]);
    } catch {
      /* ignore read errors */
    }
    e.target.value = '';
  };

  const handleRemovePhoto = (id: string) => {
    onChange(
      'photos',
      data.photos.filter((p) => p.id !== id)
    );
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-1 shrink-0 rounded-full bg-sky-600" aria-hidden />
        <h3 className="text-base font-semibold text-zinc-900">Media/Dokumentasi</h3>
      </div>

      <div className="rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50/50 p-6 text-center transition-colors hover:border-sky-400/80 hover:bg-sky-50/30">
        <label htmlFor="photo-upload" className="cursor-pointer">
          <div className="flex flex-col items-center justify-center gap-2">
            <Upload className="h-8 w-8 text-zinc-400" />
            <p className="text-sm font-medium text-zinc-800">Klik untuk unggah foto</p>
            <p className="text-xs text-zinc-500">PNG, JPG, atau GIF — dapat beberapa file sekaligus</p>
          </div>
          <input
            id="photo-upload"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
      </div>

      {data.photos.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {data.photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white"
            >
              <img src={photo.dataUrl} alt="Lampiran dokumentasi" className="h-28 w-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemovePhoto(photo.id)}
                className="absolute top-1 right-1 rounded-md bg-red-600/90 p-1 text-white opacity-0 transition-opacity hover:bg-red-600 group-hover:opacity-100"
                aria-label="Hapus foto"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
