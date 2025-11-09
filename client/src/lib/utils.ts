import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toPersianNumber(str: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
}

export function formatPrice(price: number): string {
  if (isNaN(price) || price === null || price === undefined) {
    return '۰ تومان';
  }
  const formatted = price.toLocaleString('en-US');
  return toPersianNumber(formatted) + ' تومان';
}
