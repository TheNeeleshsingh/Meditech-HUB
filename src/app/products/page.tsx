import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ShieldCheck, Award, CheckCircle, ArrowRight } from 'lucide-react';
import styles from './page.module.css';
import ClientSearchBar from './ClientSearchBar';
import ProductImage from './ProductImage';
import ClientCompareButton from './[id]/ClientCompareButton';

interface Spec {
  label: string;
  value: string;
}

function getSpec(specificationsStr: string, label: string): string | null {
  try {
    const specs: Spec[] = JSON.parse(specificationsStr || '[]');
    const match = specs.find(s => s.label.toLowerCase() === label.toLowerCase());
    return match ? match.value : null;
  } catch (e) {
    return null;
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string, q?: string, brand?: string, availability?: string }>
}) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams.category;
  const searchQuery = resolvedParams.q;
  const brandQuery = resolvedParams.brand;
  const availabilityQuery = resolvedParams.availability;

  const products = await prisma.product.findMany({
    where: {
      AND: [
        currentCategory ? {
          category: {
            equals: currentCategory === 'diagnostic' ? 'Diagnostic Equipment'
                  : currentCategory === 'monitoring' ? 'Patient Monitoring Equipment'
                  : currentCategory === 'icu' ? 'ICU Equipment'
                  : currentCategory === 'ot' ? 'Operation Theatre Equipment'
                  : currentCategory === 'furniture' ? 'Hospital Furniture'
                  : currentCategory === 'sterilization' ? 'Sterilization Equipment'
                  : currentCategory === 'laboratory' ? 'Laboratory Equipment' : currentCategory,
          }
        } : {},
        searchQuery ? { name: { contains: searchQuery } } : {},
        brandQuery ? { brand: brandQuery } : {},
        availabilityQuery ? { availability: availabilityQuery } : {}
      ]
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Medical Equipment Catalog</h1>
          <p className={styles.subtitle}>Browse our extensive range of high-performance clinical tools, hospital furniture, and machines.</p>
          
          <ClientSearchBar />

          <div className={styles.filters}>
            <Link href={`/products${searchQuery ? `?q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${!currentCategory ? styles.active : ''}`}>All Items</Link>
            <Link href={`/products?category=diagnostic${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'diagnostic' ? styles.active : ''}`}>Diagnostic Equipment</Link>
            <Link href={`/products?category=monitoring${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'monitoring' ? styles.active : ''}`}>Patient Monitoring</Link>
            <Link href={`/products?category=icu${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'icu' ? styles.active : ''}`}>ICU Equipment</Link>
            <Link href={`/products?category=ot${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'ot' ? styles.active : ''}`}>Operation Theatre</Link>
            <Link href={`/products?category=furniture${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'furniture' ? styles.active : ''}`}>Hospital Furniture</Link>
            <Link href={`/products?category=sterilization${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'sterilization' ? styles.active : ''}`}>Sterilization</Link>
            <Link href={`/products?category=laboratory${searchQuery ? `&q=${searchQuery}` : ''}`} className={`${styles.filterBtn} ${currentCategory === 'laboratory' ? styles.active : ''}`}>Laboratory</Link>
          </div>
        </div>
      </div>

      <div className={`container ${styles.gridContainer}`}>
        {products.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>No products found</h2>
            <p>Please try selecting a different category or search term.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => {
              const price = getSpec(product.specifications, "Est. Price");
              const moq = getSpec(product.specifications, "MOQ");
              const leadTime = getSpec(product.specifications, "Lead Time");
              const isSurgical = product.category.toLowerCase().includes('surgical') || product.category.toLowerCase().includes('instruments') || product.category.toLowerCase().includes('theatre');

              return (
                <div key={product.id} className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <ProductImage 
                      src={product.imageUrl} 
                      alt={product.name} 
                      category={product.category} 
                      fill 
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={styles.image} 
                    />
                    <div className={styles.cardBadges}>
                      <span className={`${styles.badge} ${styles.brand}`}>{product.brand}</span>
                      <span className={`${styles.badge} ${
                        product.availability === 'IN_STOCK' || product.availability === 'In Stock' 
                          ? styles['stock-in'] 
                          : product.availability === 'OUT_OF_STOCK' || product.availability === 'Out of Stock'
                            ? styles['stock-out'] 
                            : styles['stock-pre']
                      }`}>
                        {(product.availability || 'IN_STOCK').replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className={styles.content}>
                    <div className={styles.categoryName}>{product.category}</div>
                    <h3 className={styles.name}>
                      <Link href={`/products/${product.id}`}>{product.name}</Link>
                    </h3>
                    
                    {/* IndiaMART pricing indicators */}
                    <div className={styles.priceRow}>
                      <span className={styles.priceVal}>{price || 'Price on Request'}</span>
                    </div>

                    <div className={styles.metaRow}>
                      {moq && <span><strong>MOQ:</strong> {moq}</span>}
                      {leadTime && <span><strong>Lead Time:</strong> {leadTime}</span>}
                    </div>

                    {/* Trust Indicators */}
                    <div className={styles.trustGrid}>
                      <span className={styles.trustBadge}>
                        <ShieldCheck size={12} className={styles.verifiedIcon} /> Verified Supplier
                      </span>
                      <span className={styles.trustBadge}>
                        <Award size={12} className={styles.trustIcon} /> OEM Warranty
                      </span>
                      <span className={styles.trustBadge}>
                        <CheckCircle size={12} className={styles.trustIcon} /> ISO Certified
                      </span>
                      {!isSurgical && (
                        <span className={styles.trustBadge}>
                          <CheckCircle size={12} className={styles.trustIcon} /> CE/FDA Compliant
                        </span>
                      )}
                    </div>

                    <p className={styles.description}>{product.shortDescription}</p>
                    
                    <div className={styles.cardActions}>
                      <Link 
                        href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=quote`} 
                        className={`btn-primary ${styles.quoteBtn}`}
                      >
                        Request Quotation
                      </Link>
                      <div className={styles.compareBtnWrapper}>
                        <ClientCompareButton product={{ id: product.id, name: product.name, imageUrl: product.imageUrl, category: product.category }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
