import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ShieldCheck, Award, CheckCircle, ArrowUpDown, Filter, ChevronRight, Check } from 'lucide-react';
import styles from './page.module.css';
import ClientSearchBar from './ClientSearchBar';
import ProductImage from './ProductImage';
import ProductCardActions from './ProductCardActions';
import FilterDrawerMobile from './FilterDrawerMobile';
import CatalogLayoutClient from './CatalogLayoutClient';
import { formatPriceRange } from '@/lib/formatters';

const MAJOR_CATEGORIES = [
  'Patient Monitoring Equipment',
  'OT Equipment',
  'Hospital Furniture',
  'Diagnostic Equipment',
  'Life Support Equipment',
  'Surgical Instruments',
  'Imaging Equipment',
  'Laboratory Equipment',
  'Emergency & Critical Care',
  'Other Hospital Equipment'
];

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
  searchParams: Promise<{ category?: string; subcategory?: string; q?: string; brand?: string; availability?: string; sort?: string }>
}) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams.category;
  const currentSubcategory = resolvedParams.subcategory;
  const searchQuery = resolvedParams.q;
  const brandQuery = resolvedParams.brand;
  const availabilityQuery = resolvedParams.availability;
  const sortOption = resolvedParams.sort || 'relevance';

  // Build filter condition
  const whereCondition: any = { AND: [] };

  if (currentCategory) {
    whereCondition.AND.push({
      category: {
        contains: currentCategory.replace('-', ' '),
        mode: 'insensitive'
      }
    });
  }

  if (currentSubcategory) {
    whereCondition.AND.push({
      subcategory: {
        contains: currentSubcategory,
        mode: 'insensitive'
      }
    });
  }

  if (searchQuery) {
    whereCondition.AND.push({
      OR: [
        { name: { contains: searchQuery, mode: 'insensitive' } },
        { brand: { contains: searchQuery, mode: 'insensitive' } },
        { category: { contains: searchQuery, mode: 'insensitive' } },
        { subcategory: { contains: searchQuery, mode: 'insensitive' } },
        { shortDescription: { contains: searchQuery, mode: 'insensitive' } }
      ]
    });
  }

  if (brandQuery) {
    whereCondition.AND.push({ brand: { contains: brandQuery, mode: 'insensitive' } });
  }

  if (availabilityQuery) {
    whereCondition.AND.push({ availability: availabilityQuery });
  }

  // Determine sorting order
  let orderByClause: any = { createdAt: 'desc' };
  if (sortOption === 'price_asc') {
    orderByClause = { minPrice: 'asc' };
  } else if (sortOption === 'price_desc') {
    orderByClause = { maxPrice: 'desc' };
  } else if (sortOption === 'newest') {
    orderByClause = { createdAt: 'desc' };
  } else if (sortOption === 'popular') {
    orderByClause = { name: 'asc' };
  }

  const products = await prisma.product.findMany({
    where: whereCondition.AND.length > 0 ? whereCondition : undefined,
    orderBy: orderByClause
  });

  // Fetch unique brands for sidebar filter
  const allBrandsRaw = await prisma.product.findMany({
    select: { brand: true },
    distinct: ['brand']
  });
  const brandsList = allBrandsRaw.map(b => b.brand).filter(Boolean);

  const buildUrl = (cat?: string, subcat?: string, brand?: string, sort?: string) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (cat) params.set('category', cat);
    if (subcat) params.set('subcategory', subcat);
    if (brand) params.set('brand', brand);
    if (sort) params.set('sort', sort);
    return `/products?${params.toString()}`;
  };

  return (
    <div className={styles.container}>
      {/* Header Banner */}
      <div className={styles.header}>
        <div className="container">
          <span className={styles.categoryBreadcrumb}>
            <Link href="/">Home</Link> / <span>Medical Equipment Catalog</span>
          </span>
          <h1 className={styles.title}>B2B Medical Equipment Procurement Catalog</h1>
          <p className={styles.subtitle}>
            Discover verified clinical grade equipment, hospital furniture, diagnostic scanners, and surgical tools from leading healthcare brands in India.
          </p>
          
          <ClientSearchBar />
        </div>
      </div>

      <div className="container">
        {/* Mobile Filter Drawer Trigger */}
        <FilterDrawerMobile
          categories={MAJOR_CATEGORIES}
          currentCategory={currentCategory}
          currentBrand={brandQuery}
          brands={brandsList}
          currentSort={sortOption}
          searchQuery={searchQuery}
        />

        <CatalogLayoutClient
          categories={MAJOR_CATEGORIES}
          currentCategory={currentCategory}
          currentSubcategory={currentSubcategory}
          brandQuery={brandQuery}
          brandsList={brandsList}
          sortOption={sortOption}
          searchQuery={searchQuery}
        >
          {/* Top Bar with Count and Sorting */}
          <div className={styles.resultsBar}>
            <div className={styles.resultsCount}>
              Showing <strong>{products.length}</strong> medical equipment products
              {currentCategory && <span> in <em>{currentCategory}</em></span>}
            </div>

            <div className={styles.sortWrapper}>
              <ArrowUpDown size={14} />
              <span className={styles.sortLabel}>Sort by:</span>
              <div className={styles.sortLinks}>
                <Link
                  href={buildUrl(currentCategory, currentSubcategory, brandQuery, 'relevance')}
                  className={`${styles.sortItem} ${sortOption === 'relevance' ? styles.activeSort : ''}`}
                >
                  Relevance
                </Link>
                <Link
                  href={buildUrl(currentCategory, currentSubcategory, brandQuery, 'price_asc')}
                  className={`${styles.sortItem} ${sortOption === 'price_asc' ? styles.activeSort : ''}`}
                >
                  Price: Low-High
                </Link>
                <Link
                  href={buildUrl(currentCategory, currentSubcategory, brandQuery, 'price_desc')}
                  className={`${styles.sortItem} ${sortOption === 'price_desc' ? styles.activeSort : ''}`}
                >
                  Price: High-Low
                </Link>
                <Link
                  href={buildUrl(currentCategory, currentSubcategory, brandQuery, 'newest')}
                  className={`${styles.sortItem} ${sortOption === 'newest' ? styles.activeSort : ''}`}
                >
                  Newest
                </Link>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {products.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No medical equipment matched your criteria</h2>
              <p>Try resetting filters or searching with broader keywords like "Monitor", "Bed", "Scanner", or "OT".</p>
              <Link href="/products" className="btn-primary" style={{ marginTop: '16px' }}>
                Reset All Filters
              </Link>
            </div>
          ) : (
            <div className={styles.grid}>
              {products.map((product) => {
                const displayPrice = formatPriceRange(product.minPrice, product.maxPrice, product.priceDisplay);
                const specMoq = product.moq || getSpec(product.specifications, 'MOQ') || '1 Unit';
                const leadTime = product.leadTime || getSpec(product.specifications, 'Lead Time') || '5–10 Days';

                return (
                  <div key={product.id} className={styles.card}>
                    {/* Image Header */}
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
                        <span
                          className={`${styles.badge} ${
                            product.availability === 'IN_STOCK' || product.availability === 'In Stock'
                              ? styles['stock-in']
                              : product.availability === 'OUT_OF_STOCK' || product.availability === 'Out of Stock'
                              ? styles['stock-out']
                              : styles['stock-pre']
                          }`}
                        >
                          {(product.availability || 'IN_STOCK').replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className={styles.content}>
                      <div className={styles.categorySubcatRow}>
                        <span className={styles.categoryName}>{product.category}</span>
                        {product.subcategory && <span className={styles.subcatDot}>• {product.subcategory}</span>}
                      </div>

                      <h3 className={styles.name}>
                        <Link href={`/products/${product.id}`}>{product.name}</Link>
                      </h3>

                      {product.modelNumber && (
                        <div className={styles.modelTag}>Model: {product.modelNumber}</div>
                      )}

                      {/* Pricing block */}
                      <div className={styles.priceRow}>
                        <div className={styles.priceVal}>{displayPrice}</div>
                        <div className={styles.priceHint}>Approx. Indian Market Price</div>
                      </div>

                      <div className={styles.metaRow}>
                        <span><strong>MOQ:</strong> {specMoq}</span>
                        <span><strong>Est. Delivery:</strong> {leadTime}</span>
                      </div>

                      {/* Trust Indicators */}
                      <div className={styles.trustGrid}>
                        <span className={styles.trustBadge}>
                          <ShieldCheck size={12} className={styles.verifiedIcon} /> Verified Supplier
                        </span>
                        <span className={styles.trustBadge}>
                          <Award size={12} className={styles.trustIcon} /> {product.warranty || 'OEM Warranty'}
                        </span>
                      </div>

                      <p className={styles.description}>{product.shortDescription}</p>

                      {/* Card Action Buttons */}
                      <ProductCardActions
                        product={{
                          id: product.id,
                          name: product.name,
                          category: product.category,
                          brand: product.brand,
                          imageUrl: product.imageUrl,
                          priceDisplay: displayPrice,
                          moq: specMoq,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CatalogLayoutClient>
      </div>
    </div>
  );
}
