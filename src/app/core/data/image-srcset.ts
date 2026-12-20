const FULL_WIDTHS: Readonly<Record<string, number>> = {
  '/images/projects/conkart/category-menu.webp': 1024,
  '/images/projects/conkart/home.webp': 1024,
  '/images/projects/conkart/join-conkart.webp': 1024,
  '/images/projects/conkart/product-price-analytics.webp': 1024,
  '/images/projects/conkart/product-details.webp': 1440,
  '/images/projects/conkart/product-listing.webp': 1440,
};

export function imageSrcset(src: string): string {
  if (!src.startsWith('/images/projects/') || !src.endsWith('.webp')) {
    return src;
  }

  const base = src.slice(0, -'.webp'.length);
  const fullWidth = FULL_WIDTHS[src] ?? 1400;
  return `${base}-480.webp 480w, ${base}-840.webp 840w, ${src} ${fullWidth}w`;
}

export function thumbnailSrc(src: string): string {
  if (!src.startsWith('/images/projects/') || !src.endsWith('.webp')) {
    return src;
  }

  return `${src.slice(0, -'.webp'.length)}-480.webp`;
}
