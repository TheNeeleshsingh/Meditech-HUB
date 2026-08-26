import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ShieldCheck, Award, CheckCircle, ArrowRight, Wrench, Activity, ShoppingBag, Download, Calendar, Truck } from 'lucide-react';
import styles from './page.module.css';
import ClientCompareButton from './ClientCompareButton';
import ProductImageGallery from './ProductImageGallery';
import DetailCardActions from './DetailCardActions';
import { formatPriceRange } from '@/lib/formatters';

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
  const certifications: string[] = JSON.parse(product.certifications || '["ISO 13485", "CE Certified"]');

  const displayPrice = formatPriceRange(product.minPrice, product.maxPrice, product.priceDisplay);
  const specMoq = product.moq || specs.find(s => s.label.toLowerCase() === 'moq')?.value || '1 Unit';
  const leadTime = product.leadTime || specs.find(s => s.label.toLowerCase() === 'lead time')?.value || '5–10 Days';
  const warranty = product.warranty || '1 Year OEM Warranty';

  const cleanSpecs = specs.filter(s =>
    s.label.toLowerCase() !== 'est. price' &&
    s.label.toLowerCase() !== 'moq' &&
    s.label.toLowerCase() !== 'lead time'
  );

  // Related products query by category or brand
  const broadCategory = product.category.split(' ')[0];
  const relatedProducts = await prisma.product.findMany({
    where: {
      OR: [
        { category: { contains: broadCategory, mode: 'insensitive' } },
        { brand: { equals: product.brand, mode: 'insensitive' } }
      ],
      id: { not: product.id }
    },
    take: 4
  });

  const isSurgical = product.category.toLowerCase().includes('surgical') || product.category.toLowerCase().includes('instruments');

  return (
    <div className={styles.container}>
      {/* Breadcrumb Header */}
      <div className={styles.header}>
        <div className="container">
          <div className={styles.breadcrumbNav}>
            <Link href="/products">← Back to Equipment Catalog</Link>
            <span className={styles.breadcrumbSep}>/</span>
            <span>{product.category}</span>
            {product.subcategory && (
              <>
                <span className={styles.breadcrumbSep}>/</span>
                <span>{product.subcategory}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={`container ${styles.productGrid}`}>
        {/* Left Column: Image Gallery */}
        <div className={styles.imageSection}>
          <ProductImageGallery
            mainImage={product.imageUrl}
            gallery={gallery}
            category={product.category}
            productName={product.name}
          />
        </div>
        
        {/* Right Column: Product Detail & Commercial Overview */}
        <div className={styles.detailsSection}>
          <div className={styles.titleWrapper}>
            <span className={styles.categoryBadge}>{product.category}</span>
            {product.subcategory && (
              <span className={styles.subcatBadge}>{product.subcategory}</span>
            )}
            <span className={styles.modelBadge}>{product.brand}</span>
            <span className={`${styles.statusBadge} ${
              product.availability === 'IN_STOCK' || product.availability === 'In Stock'
                ? styles.IN_STOCK
                : product.availability === 'OUT_OF_STOCK' || product.availability === 'Out of Stock'
                  ? styles.OUT_OF_STOCK
                  : styles.LIMITED
            }`}>
              {(product.availability || 'IN_STOCK').replace('_', ' ')}
            </span>
          </div>
          
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.modelInfo}>
            {product.modelNumber ? `Model No: ${product.modelNumber}` : product.modelInfo}
          </div>

          {/* Pricing and Commercial Info Panel */}
          <div className={styles.pricePanel}>
            <div className={styles.priceItem}>
              <span className={styles.priceLabel}>Approx. Indian Market Price:</span>
              <span className={styles.priceValue}>{displayPrice}</span>
            </div>

            <div className={styles.metaSpecs}>
              <div className={styles.metaSpecItem}>
                <strong>MOQ:</strong> {specMoq}
              </div>
              <div className={styles.metaSpecItem}>
                <Truck size={14} /> <strong>Delivery:</strong> {leadTime}
              </div>
              <div className={styles.metaSpecItem}>
                <Award size={14} /> <strong>Warranty:</strong> {warranty}
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className={styles.trustSection}>
            <h3>Procurement & Quality Indicators</h3>
            <div className={styles.trustBanner}>
              <div className={styles.trustItem}>
                <ShieldCheck size={20} className={styles.verifiedIcon} />
                <div className={styles.trustText}>
                  <strong>{product.supplierName || 'Verified Supplier'}</strong>
                  <span>Direct OEM / Authorized Dealer</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Award size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>OEM Warranty Support</strong>
                  <span>Factory guaranteed calibration & repair</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Wrench size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>Installation & Training</strong>
                  <span>On-site clinical engineer setup</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <CheckCircle size={20} className={styles.trustIcon} />
                <div className={styles.trustText}>
                  <strong>Certified Standards</strong>
                  <span>{certifications.join(' • ')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Primary CTA Buttons */}
          <DetailCardActions
            product={{
              id: product.id,
              name: product.name,
              category: product.category,
              brand: product.brand,
              imageUrl: product.imageUrl,
              priceDisplay: displayPrice,
              moq: specMoq,
              brochureUrl: product.brochureUrl,
            }}
          />

          {/* Usage Explanation */}
          {product.usageExplanation && (
            <div className={styles.infoCard}>
              <h3>Clinical Usage & Application</h3>
              <p className={styles.usageText}>{product.usageExplanation}</p>
            </div>
          )}

          {/* Full Description */}
          {product.fullDescription && (
            <div className={styles.infoCard}>
              <h3>Product Description</h3>
              <p className={styles.usageText}>{product.fullDescription}</p>
            </div>
          )}

          {/* Specifications & Features */}
          <div className={styles.specsFeaturesGrid}>
            {features.length > 0 && (
              <div className={styles.specsCard}>
                <h3>Key Features</h3>
                <ul className={styles.featureList}>
                  {features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
            )}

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

          {/* Why Buy From Meditech HUB */}
          <div className={styles.whyBuyBox}>
            <h3>Why Buy From Meditech HUB?</h3>
            <div className={styles.whyBuyGrid}>
              <div className={styles.whyBuyItem}>
                <ShieldCheck size={18} />
                <div>
                  <strong>Verified Suppliers</strong>
                  <span>All vendors screened for valid ISO 13485 / CDSCO credentials.</span>
                </div>
              </div>
              <div className={styles.whyBuyItem}>
                <CheckCircle size={18} />
                <div>
                  <strong>Genuine Equipment</strong>
                  <span>Brand new factory sealed units direct from OEM.</span>
                </div>
              </div>
              <div className={styles.whyBuyItem}>
                <Activity size={18} />
                <div>
                  <strong>After-Sales Support</strong>
                  <span>Biomedical engineering support & AMC packages available.</span>
                </div>
              </div>
              <div className={styles.whyBuyItem}>
                <Award size={18} />
                <div>
                  <strong>Competitive B2B Quotes</strong>
                  <span>Consolidated procurement quotes tailored for Indian healthcare budgets.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Procured Together / Related Equipment */}
      {relatedProducts.length > 0 && (
        <div className={`container ${styles.relatedSection}`}>
          <h2 className={styles.relatedTitle}>Frequently Procured Together & Related Equipment</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((p) => {
              const pPrice = formatPriceRange(p.minPrice, p.maxPrice, p.priceDisplay);
              return (
                <Link href={`/products/${p.id}`} key={p.id} className={styles.relatedCard}>
                  <div className={styles.relatedImgWrapper}>
                    <img src={p.imageUrl} alt={p.name} className={styles.relatedImg} />
                  </div>
                  <div className={styles.relatedContent}>
                    <div className={styles.relatedBrand}>{p.brand}</div>
                    <h4>{p.name}</h4>
                    <div className={styles.relatedPrice}>{pPrice}</div>
                    <div className={styles.relatedLink}>
                      View Equipment <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
