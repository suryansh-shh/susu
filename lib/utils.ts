export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function makeCartKey(productId: string, size: string, color: string): string {
  return `${productId}__${size.trim().toLowerCase()}__${color.trim().toLowerCase()}`;
}

export function getFreeShippingThresholdInr(): number {
  return 10000;
}

export function calculateShippingInr(subtotalInr: number): number {
  if (subtotalInr === 0) return 0;
  return subtotalInr >= getFreeShippingThresholdInr() ? 0 : 450;
}

export function calculateTaxInr(subtotalInr: number): number {
  return Math.round(subtotalInr * 0.12); // 12% GST estimate for apparel prototype
}
