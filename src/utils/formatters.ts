// Utility functions for formatting data

/**
 * Format price in UZS with space separators and сум suffix
 * @param price - Numeric price value
 * @returns Formatted price string (e.g., "45 000 сум")
 */
export function formatPrice(price: number): string {
  // Convert to string and add space separators for thousands
  const formatted = price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} сум`;
}

/**
 * Check if a string contains Cyrillic characters (Russian text)
 * @param text - Text to check
 * @returns True if text contains Cyrillic characters
 */
export function isCyrillic(text: string): boolean {
  return /[\u0400-\u04FF]/.test(text);
}
