"use client";

import { useRef, useState } from "react";

type Props = {
  onImage: (dataUrl: string) => void;
  preview: string | null;
};

// Compresse l'image en dataURL (max 1280px, jpeg) pour limiter le payload.
async function fileToDataUrl(file: File): Promise<string> {
  const raw = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const max = 1280;
      let { width, height } = img;
      if (width > max || height > max) {
        const ratio = Math.min(max / width, max / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(raw);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => resolve(raw);
    img.src = raw;
  });
}

export default function ImageUpload({ onImage, preview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  async function handle(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const dataUrl = await fileToDataUrl(file);
    onImage(dataUrl);
    setLoading(false);
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handle}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        className="w-full rounded-2xl border-2 border-dashed border-white/15 bg-card/50 p-6 text-center transition active:scale-[0.98]"
      >
        {preview ? (
          <img
            src={preview}
            alt="conversation"
            className="mx-auto max-h-72 rounded-xl object-contain"
          />
        ) : (
          <div className="py-8">
            <div className="text-4xl mb-2">📸</div>
            <p className="font-medium text-white/80">
              {loading ? "Chargement..." : "Ajoute un screenshot"}
            </p>
            <p className="text-xs text-white/40 mt-1">
              Capture ta conversation et touche ici
            </p>
          </div>
        )}
      </button>
      {preview && (
        <button
          onClick={() => inputRef.current?.click()}
          className="mt-2 w-full text-center text-sm text-accent"
        >
          Changer d'image
        </button>
      )}
    </div>
  );
}
