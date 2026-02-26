import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Heavensway className utility
 * - Deduplicates Tailwind classes
 * - Merges conditional classes safely
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(...inputs));
}
