import dims from '@/data/image-dims.json';

// Original-asset image with a small + large WebP and intrinsic size.
export default function Pic({ k, alt = '', sizes = '50vw', eager = false, className, style }) {
  if (k.startsWith('reel-')) {
    return (
      <img
        src={`/reels/${k}.webp`}
        alt={alt}
        width={540}
        height={960}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
        style={style}
      />
    );
  }
  const [w, h] = dims[k] || [1200, 800];
  const srcSet = w > 760 ? `/img/${k}-sm.webp 760w, /img/${k}.webp ${w}w` : undefined;
  return (
    <img
      src={`/img/${k}.webp`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
