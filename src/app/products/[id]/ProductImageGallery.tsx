'use client';

import React, { useState, useEffect } from 'react';
import ProductImage from '../ProductImage';
import styles from './page.module.css';

interface ProductImageGalleryProps {
  mainImage: string;
  gallery: string[];
  category: string;
  productName: string;
}

export default function ProductImageGallery({
  mainImage,
  gallery = [],
  category,
  productName
}: ProductImageGalleryProps) {
  // Combine mainImage and gallery into a single deduplicated list
  const allImages = React.useMemo(() => {
    const images = [mainImage, ...gallery].filter(Boolean);
    return Array.from(new Set(images));
  }, [mainImage, gallery]);

  const [activeImage, setActiveImage] = useState<string>(mainImage);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<string>('center center');

  // Reset active image if product changes
  useEffect(() => {
    setActiveImage(mainImage);
  }, [mainImage]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <div className={styles.galleryContainer}>
      {/* Main Hero Image with Zoom functionality */}
      <div 
        className={styles.mainImageWrapper}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setZoomOrigin('center center');
        }}
        onMouseMove={handleMouseMove}
      >
        <ProductImage
          src={activeImage}
          alt={productName}
          category={category}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 500px"
          className={styles.mainGalleryImage}
          style={{
            transformOrigin: zoomOrigin,
            transform: isHovered ? 'scale(2)' : 'scale(1)',
            transition: isHovered ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {/* Thumbnail Gallery (shown only if there is more than 1 image) */}
      {allImages.length > 1 && (
        <div className={styles.thumbnailList}>
          {allImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(img)}
              className={`${styles.thumbnailBtn} ${activeImage === img ? styles.activeThumbnail : ''}`}
              aria-label={`View image angle ${idx + 1}`}
            >
              <ProductImage
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                category={category}
                width={80}
                height={60}
                className={styles.thumbnailImage}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
