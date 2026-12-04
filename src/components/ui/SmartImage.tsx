import { memo } from 'react';
import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/router';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export const SmartImage = memo(function SmartImage({
  src,
  alt,
  className,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
}: SmartImageProps) {
  const resolvedSrc = withBasePath(src);
  const base = resolvedSrc.replace(/\.(jpe?g|png|webp|avif)$/i, '');
  const avif = `${base}.avif`;
  const webp = `${base}.webp`;

  return (
    <picture>
      <source srcSet={avif} type="image/avif" />
      <source srcSet={webp} type="image/webp" />
      <img
        src={resolvedSrc}
        alt={alt}
        className={cn('w-full h-auto object-cover', className)}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        width={width}
        height={height}
      />
    </picture>
  );
});
