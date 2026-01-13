/**
 * Mock helpers for testing Next.js API routes
 */

// Mock NextResponse
export class MockNextResponse {
  private _body: unknown
  private _status: number
  private _headers: Map<string, string>
  public cookies: MockCookies

  constructor(body: unknown, init: { status?: number; headers?: Record<string, string> } = {}) {
    this._body = body
    this._status = init.status || 200
    this._headers = new Map(Object.entries(init.headers || {}))
    this.cookies = new MockCookies()
  }

  get status(): number {
    return this._status
  }

  async json(): Promise<unknown> {
    return this._body
  }

  static json(
    data: unknown,
    init: { status?: number; headers?: Record<string, string> } = {}
  ): MockNextResponse {
    return new MockNextResponse(data, init)
  }
}

// Mock cookies
export class MockCookies {
  private _cookies: Map<string, { value: string; options: Record<string, unknown> }>

  constructor() {
    this._cookies = new Map()
  }

  set(name: string, value: string, options?: Record<string, unknown>): void {
    this._cookies.set(name, { value, options: options || {} })
  }

  get(name: string): { value: string; options: Record<string, unknown> } | undefined {
    return this._cookies.get(name)
  }
}

// Mock NextRequest
export class MockNextRequest {
  url: string
  method: string
  private _body: unknown
  headers: Map<string, string>

  constructor(
    url: string,
    init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}
  ) {
    this.url = url
    this.method = init.method || 'GET'
    this._body = init.body
    this.headers = new Map(Object.entries(init.headers || {}))
  }

  async json(): Promise<unknown> {
    return this._body
  }
}
