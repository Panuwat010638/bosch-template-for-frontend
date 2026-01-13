import { z } from 'zod'

export const productSchema = z.object({
  name: z.string().min(1, 'กรุณากรอกชื่อสินค้า').max(200),
  description: z.string().min(10, 'คำอธิบายต้องมีอย่างน้อย 10 ตัวอักษร'),
  price: z.number().positive('ราคาต้องมากกว่า 0').max(1000000),
  stock: z.number().int().nonnegative('จำนวนต้องไม่ติดลบ'),
  categoryId: z.string().min(1, 'กรุณาเลือกหมวดหมู่'),
  images: z.array(z.string().url()).min(1, 'ต้องมีรูปภาพอย่างน้อย 1 รูป'),
})

export const productQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(12),
  category: z.string().optional(),
})

export type ProductInput = z.infer<typeof productSchema>
export type ProductQueryInput = z.infer<typeof productQuerySchema>
