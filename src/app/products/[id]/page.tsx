import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ShieldCheck, Award, CheckCircle, ArrowRight, Wrench, Activity } from 'lucide-react';
import styles from './page.module.css';
import ClientCompareButton from './ClientCompareButton';
import ProductImageGallery from './ProductImageGallery';

interface Spec {
  label: string;
  value: string;
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const product = await prisma.product.findUnique({
    where: { id: resolvedParams.id }
  });

  if (!product) {
    notFound();
  }

  const specs: Spec[] = JSON.parse(product.specifications || '[]');
  const features: string[] = JSON.parse(product.features || '[]');
  const gallery: string[] = JSON.parse(product.gallery || '[]');

  const price = specs.find(s => s.label.toLowerCase() === 'est. price')?.value;
  const moq = specs.find(s => s.label.toLowerCase() === 'moq')?.value;
  const leadTime = specs.find(s => s.label.toLowerCase() === 'lead time')?.value;

  const cleanSpecs = specs.filter(s => 
    s.label.toLowerCase() !== 'est. price' && 
    s.label.toLowerCase() !== 'moq' && 
    s.label.toLowerCase() !== 'lead time'
  );

  const broadCategory = product.category.split(' ')[0];
  const relatedProducts = await prisma.product.findMany({
    where: {
      category: { contains: broadCategory },
      id: { not: product.id }
    },
    take: 3
  });

  const isSurgical = product.category.toLowerCase().includes('surgical') || product.category.toLowerCase().includes('instruments');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="container">
          <Link href="/products" className={styles.backLink}>← Back to Catalog</Link>
        </div>
      </div>

      <div className={`container ${styles.productGrid}`}>
        <div className={styles.imageSection}>
          <ProductImageGallery 
            mainImage={product.imageUrl}
            gallery={gallery}
            category={product.category}
            productName={product.name}
          />
        </div>
        
        <div className={styles.detailsSection}>
          <div className={styles.titleWrapper}>
            <span className={styles.categoryBadge}>{product.category}</span>
            <span className={styles.modelBadge}>{product.brand}</span>
            <span className={`${styles.statusBadge} ${
              product.availability === 'IN_STOCK' || product.availability === 'In Stock'
                ? styles.IN_STOCK
                : product.availability === 'OUT_OF_STOCK' || product.availability === 'Out of Stock'
                  ? styles.OUT_OF_STOCK
                  : styles.LIMITED
            }`}>
              {product.availability.replace('_', ' ')}
            </span>
          </div>
          
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.modelInfo}>{product.modelInfo}</div>

          {/* Pricing and MOQ panel */}
          <div className={styles.pricePanel}>
            <div className={styles.priceItem}>
              <span className={styles.priceLabel}>Estimated Price:</span>
              <span className={styles.priceValue}>{price || 'Price on Request'}</span>
            </div>
            <div className={styles.metaSpecs}>
              {moq && (
                <div className={styles.metaSpecItem}>
                  <strong>MOQ:</strong> {moq}
                </div>
              )}
              {leadTime && (
                <div className={styles.metaSpecItem}>
                  <strong>Lead Time:</strong> {leadTime}
                </div>
              )}
            </div>
          </div>

          {/* Trust indicators */}
          <div className={styles.trustSection}>
            <h3>Procurement Confidence Indicators</h3>
            <div className={styles.trustBanner}>
              <div className={styles.trustItem}>
                <ShieldCheck size={20} className={styles.verifiedIcon} />
                <div className={styles.trustText}>
                  <strong>Verified Supplier</strong>
                  <span>Direct OEM authorization</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Award size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>OEM Warranty</strong>
                  <span>Full factory warranty support</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Wrench size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>Installation Support</strong>
                  <span>On-site engineering calibration</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Activity size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>Biomedical Assistance</strong>
                  <span>24/7 AMC clinical support</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <CheckCircle size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>ISO Certified</strong>
                  <span>ISO 9001 & 13485 processes</span>
                </div>
              </div>
              {!isSurgical && (
                <div className={styles.trustItem}>
                  <CheckCircle size={20} className={styles.trustIcon} />
                  <div className={styles.trustText}>
                    <strong>CE/FDA Compliant</strong>
                    <span>Validated clinical safety approval</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3>Usage Explanation</h3>
            <p className={styles.usageText}>{product.usageExplanation}</p>
          </div>

          <div className={styles.specsFeaturesGrid}>
            <div className={styles.specsCard}>
              <h3>Key Features</h3>
              <ul className={styles.featureList}>
                {features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            {cleanSpecs.length > 0 && (
              <div className={styles.specsCard}>
                <h3>Technical Specifications</h3>
                <div className={styles.specsList}>
                  {cleanSpecs.map((spec, index) => (
                    <div key={index} className={styles.specItem}>
                      <span className={styles.specLabel}>{spec.label}</span>
                      <span className={styles.specValue}>{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className={styles.actions}>
            <Link href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=quote`} className="btn-primary">
              Request Quotation
            </Link>
            <Link href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=demo`} className="btn-secondary">
              Schedule Demo
            </Link>
            {product.brochureUrl && product.brochureUrl !== '#' && (
              <a href={product.brochureUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ textAlign: 'center' }}>
                Download Brochure (PDF)
              </a>
            )}
            <ClientCompareButton product={{ id: product.id, name: product.name, imageUrl: product.imageUrl, category: product.category }} />
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className={`container ${styles.relatedSection}`}>
          <h2 className={styles.relatedTitle}>Frequently Procured Together</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((p) => (
              <Link href={`/products/${p.id}`} key={p.id} className={styles.relatedCard}>
                <div className={styles.relatedImgWrapper}>
                  <img src={p.imageUrl} alt={p.name} className={styles.relatedImg} />
                </div>
                <div className={styles.relatedContent}>
                  <div className={styles.relatedBrand}>{p.brand}</div>
                  <h4>{p.name}</h4>
                  <div className={styles.relatedLink}>View Specs <ArrowRight size={14} /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
