import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhonePreviewProps {
  src: string;
  alt: string;
  cropMode?: 'framed' | 'full-phone';
  className?: string;
}

export default function PhonePreview({
  src,
  alt,
  cropMode = 'framed',
  className = '',
}: PhonePreviewProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative mx-auto aspect-[44/96] w-full overflow-hidden rounded-[2rem] bg-ugashop-surface shadow-[0_24px_60px_-20px_rgba(20,23,26,0.18)] ring-1 ring-ugashop-border ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-ugashop-peach-soft via-ugashop-surface to-ugashop-variant p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ugashop-peach text-ugashop-orange">
            <Smartphone className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-ugashop-ink">Ugashop App Preview</p>
          <p className="text-xs text-ugashop-muted">{alt}</p>
        </div>
      ) : cropMode === 'framed' ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none"
        />
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top select-none"
        />
      )}
    </div>
  );
}
