import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
  }).format(price)
}

export function getStockStatus(stock: number): { color: string; text: string } {
  if (stock === 0) return { color: 'gray', text: 'สินค้าหมด' }
  if (stock < 5) return { color: 'red', text: 'ใกล้หมด' }
  if (stock < 10) return { color: 'yellow', text: 'เหลือน้อย' }
  return { color: 'green', text: 'พร้อมส่ง' }
}

export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
