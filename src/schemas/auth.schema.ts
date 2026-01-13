import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string({ message: 'กรุณากรอกอีเมล' })
    .min(1, 'กรุณากรอกอีเมล')
    .email('รูปแบบอีเมลไม่ถูกต้อง'),
  password: z
    .string({ message: 'กรุณากรอกรหัสผ่าน' })
    .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
    .max(100, 'รหัสผ่านยาวเกินไป'),
})

export type LoginInput = z.infer<typeof loginSchema>
