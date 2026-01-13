# Bosch Frontend Template

Next.js 16 + TypeScript + Tailwind CSS template พร้อมระบบ Login และ Product Listing

## Architecture

### Frontend Flow (Client-side)

```
┌─────────────────────────────┐
│      React Components       │
│   (src/components/)         │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│       Custom Hooks          │
│   (src/hooks/)              │
│   - useAuth                 │
│   - useProducts             │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│      Service Layer          │
│   (src/services/)           │
│   - auth.service.ts         │
│   - product.service.ts      │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│     Axios Instance          │
│   (src/lib/axios.ts)        │
│   - Interceptors            │
│   - Auth headers            │
└──────────────┬──────────────┘
               │
               ▼
         REST API
```

### Backend Flow (API Routes)

```
┌─────────────────────────────┐
│         REST API            │
│   /api/auth/login           │
│   /api/auth/logout          │
│   /api/auth/me              │
│   /api/products             │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│     API Route Handler       │
│   (app/api/*/route.ts)      │
│   - Validate request (Zod)  │
│   - Business logic          │
│   - Handle HTTP response    │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│   Mock Data / Future DB     │
│   (src/config/mock-data.ts) │
└─────────────────────────────┘
```

## Getting Started

### 1. ติดตั้ง Dependencies

```bash
# แตกไฟล์ zip แล้วเข้าไปในโฟลเดอร์
cd bosch-frontend-template

# ติดตั้ง packages
npm install
```

### 2. รันโปรเจค

```bash
# Development mode
npm run dev

# Build สำหรับ production
npm run build

# รัน production server
npm start
```

### 3. เปิดเว็บ

เข้า [http://localhost:3000](http://localhost:3000)

### 4. ทดสอบ Login

| Email | Password | Role |
|-------|----------|------|
| admin@test.com | 123456 | admin |
| user@test.com | 123456 | user |
| demo@test.com | 123456 | user |

## Project Structure

```
bosch-frontend-template/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Route group สำหรับหน้า auth
│   │   └── login/page.tsx        # หน้า Login
│   ├── api/                      # API Routes (Controller Layer)
│   │   ├── auth/
│   │   │   ├── login/route.ts    # POST /api/auth/login
│   │   │   ├── logout/route.ts   # POST /api/auth/logout
│   │   │   └── me/route.ts       # GET /api/auth/me
│   │   └── products/route.ts     # GET /api/products
│   ├── dashboard/
│   │   ├── layout.tsx            # Layout สำหรับ dashboard
│   │   └── products/page.tsx     # หน้าแสดงสินค้า
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # หน้าแรก (redirect)
│
├── src/
│   ├── components/               # React Components
│   │   ├── ui/                   # UI Components พื้นฐาน
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── shared/               # Shared Components
│   │   │   ├── Header.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── ErrorMessage.tsx
│   │   └── sections/             # Section Components (หน้าย่อย)
│   │       ├── login/
│   │       │   └── LoginSec01.tsx
│   │       └── products/
│   │           └── ProductsSec01.tsx
│   │
│   ├── context/                  # React Context
│   │   └── AuthContext.tsx       # จัดการ state การ login
│   │
│   ├── hooks/                    # Custom Hooks
│   │   ├── useAuth.ts            # hook สำหรับ authentication
│   │   └── useProducts.ts        # hook สำหรับดึงข้อมูลสินค้า
│   │
│   ├── services/                 # Service Layer
│   │   ├── auth.service.ts       # เรียก API auth
│   │   └── product.service.ts    # เรียก API products
│   │
│   ├── schemas/                  # Zod Validation Schemas
│   │   ├── auth.schema.ts        # validate login form
│   │   └── product.schema.ts     # validate product query
│   │
│   ├── types/                    # TypeScript Types
│   │   ├── auth.ts               # User, LoginRequest, etc.
│   │   ├── product.ts            # Product type
│   │   └── common.ts             # ApiResponse, Pagination
│   │
│   ├── config/                   # Configuration
│   │   └── mock-data.ts          # ข้อมูล mock users และ products
│   │
│   └── lib/                      # Utilities
│       ├── axios.ts              # Axios instance + interceptors
│       └── utils.ts              # Helper functions (cn)
│
├── __tests__/                    # Jest Tests
│   ├── api/
│   │   ├── login.test.ts         # ทดสอบ Login API
│   │   └── products.test.ts      # ทดสอบ Products API
│   └── helpers/
│       └── next-mock.ts          # Mock helpers
│
├── middleware.ts                 # Route protection
├── jest.config.js                # Jest configuration
└── jest.setup.js                 # Jest setup
```

## Key Concepts

### 1. Context (AuthContext)

จัดการ state การ login ทั้งแอป:

```tsx
// การใช้งาน
const { user, login, logout, isAuthenticated } = useAuthContext()
```

- เก็บข้อมูล user ที่ login
- เก็บ token ใน localStorage
- ตรวจสอบสถานะ login อัตโนมัติเมื่อเปิดเว็บ

### 2. Custom Hooks

**useAuth** - จัดการ login/logout:

```tsx
const { login, logout, isLoading, error } = useAuth()

// Login
await login({ email: 'admin@test.com', password: '123456' })
```

**useProducts** - ดึงข้อมูลสินค้า:

```tsx
const { products, pagination, isLoading, error, fetchProducts } = useProducts()

// ดึงข้อมูล
fetchProducts({ page: 1, limit: 12, category: 'iphone' })
```

### 3. Service Layer

แยก logic การเรียก API ออกจาก component:

```tsx
// src/services/auth.service.ts
export const authService = {
  login: (data) => api.post('/api/auth/login', data),
  logout: () => api.post('/api/auth/logout'),
  getMe: () => api.get('/api/auth/me'),
}
```

### 4. Middleware

ป้องกัน route `/dashboard/*` สำหรับผู้ที่ยังไม่ login:

```ts
// middleware.ts
if (pathname.startsWith('/dashboard') && !token) {
  return NextResponse.redirect('/login')
}
```

### 5. Zod Validation

ตรวจสอบข้อมูลใน API routes:

```ts
// ตัวอย่าง login validation
const loginSchema = z.object({
  email: z.string().email('รูปแบบอีเมลไม่ถูกต้อง'),
  password: z.string().min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'),
})
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | เข้าสู่ระบบ |
| POST | /api/auth/logout | ออกจากระบบ |
| GET | /api/auth/me | ดึงข้อมูล user ปัจจุบัน |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | ดึงรายการสินค้า |
| GET | /api/products?page=1&limit=12 | Pagination |
| GET | /api/products?category=iphone | Filter by category |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | รัน development server |
| `npm run build` | Build สำหรับ production |
| `npm start` | รัน production server |
| `npm run lint` | ตรวจสอบ code ด้วย ESLint |
| `npm run test` | รัน unit tests |

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Validation**: Zod
- **HTTP Client**: Axios
- **Testing**: Jest + Testing Library
