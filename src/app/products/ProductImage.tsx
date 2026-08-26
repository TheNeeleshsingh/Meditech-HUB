'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface ProductImageProps {
  src: string;
  alt: string;
  category: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

export default function ProductImage({
  src,
  alt,
  category,
  fill = false,
  width,
  height,
  className,
  sizes,
  priority = false,
  style
}: ProductImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(src);
  const [hasError, setHasError] = useState<boolean>(false);

  // If the src prop changes externally, update our state
  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const getFallbackImage = (cat: string): string => {
    const lowerCat = cat.toLowerCase();
    if (
      lowerCat.includes('imaging') ||
      lowerCat.includes('mri') ||
      lowerCat.includes('ct') ||
      lowerCat.includes('x-ray') ||
      lowerCat.includes('ultrasound') ||
      lowerCat.includes('endoscopy')
    ) {
      return 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600';
    }
    if (
      lowerCat.includes('life support') ||
      lowerCat.includes('ventilator') ||
      lowerCat.includes('anesthesia') ||
      lowerCat.includes('defibrillator') ||
      lowerCat.includes('dialysis') ||
      lowerCat.includes('pump')
    ) {
      return 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=600';
    }
    if (lowerCat.includes('monitor')) {
      return 'https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=600';
    }
    if (lowerCat.includes('surgical') || lowerCat.includes('forceps') || lowerCat.includes('scissors') || lowerCat.includes('scalpel')) {
      return 'https://images.unsplash.com/photo-1584362917165-526a968579e8?q=80&w=600';
    }
    return 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=600';
  };

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(getFallbackImage(category));
    }
  };

  const isSvgOrLocal = imgSrc.endsWith('.svg') || imgSrc.startsWith('/');

  const imageProps = fill
    ? { fill, sizes, priority, onError: handleError, style, unoptimized: isSvgOrLocal }
    : { width: width || 400, height: height || 300, priority, onError: handleError, style, unoptimized: isSvgOrLocal };

  return (
    <Image
      src={imgSrc || getFallbackImage(category)}
      alt={alt}
      className={className}
      placeholder="blur"
      blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxIDEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNlMmU4ZjAiLz48L3N2Zz4="
      {...imageProps}
    />
  );
}
