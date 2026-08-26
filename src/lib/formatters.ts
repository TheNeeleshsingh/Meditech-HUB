/**
 * Formats a number into Indian Rupee currency format (en-IN).
 * Examples:
 * 22500 -> ₹22,500
 * 125000 -> ₹1,25,000
 * 550000 -> ₹5,50,000
 * 1250000 -> ₹12,50,000
 */
export function formatIndianCurrency(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount) || amount <= 0) {
    return 'Price on Request';
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats price ranges cleanly.
 * Examples:
 * min: 22000, max: 35000 -> ₹22,000 – ₹35,000
 * min: 125000, max: null -> From ₹1,25,000
 * priceDisplay explicitly set -> returns priceDisplay
 */
export function formatPriceRange(
  minPrice?: number | null,
  maxPrice?: number | null,
  priceDisplay?: string | null
): string {
  if (priceDisplay && priceDisplay.trim() !== '') {
    return priceDisplay;
  }

  if (minPrice && maxPrice && minPrice > 0 && maxPrice > 0) {
    if (minPrice === maxPrice) {
      return formatIndianCurrency(minPrice);
    }
    return `${formatIndianCurrency(minPrice)} – ${formatIndianCurrency(maxPrice)}`;
  }

  if (minPrice && minPrice > 0) {
    return `From ${formatIndianCurrency(minPrice)}`;
  }

  if (maxPrice && maxPrice > 0) {
    return `Up to ${formatIndianCurrency(maxPrice)}`;
  }

  return 'Price on Request';
}
