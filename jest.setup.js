import '@testing-library/jest-dom'

// Polyfill for Web APIs used by Next.js
class MockHeaders {
  constructor(init) {
    this._headers = new Map()
    if (init) {
      if (init instanceof MockHeaders) {
        init._headers.forEach((v, k) => this._headers.set(k, v))
      } else if (Array.isArray(init)) {
        init.forEach(([key, value]) => this._headers.set(key.toLowerCase(), value))
      } else if (typeof init === 'object') {
        Object.entries(init).forEach(([key, value]) => this._headers.set(key.toLowerCase(), value))
      }
    }
  }

  get(name) {
    return this._headers.get(name.toLowerCase()) || null
  }

  set(name, value) {
    this._headers.set(name.toLowerCase(), value)
  }

  has(name) {
    return this._headers.has(name.toLowerCase())
  }

  delete(name) {
    this._headers.delete(name.toLowerCase())
  }

  forEach(callback) {
    this._headers.forEach(callback)
  }

  entries() {
    return this._headers.entries()
  }

  keys() {
    return this._headers.keys()
  }

  values() {
    return this._headers.values()
  }
}

class MockRequest {
  constructor(input, init = {}) {
    this.url = typeof input === 'string' ? input : input.url
    this.method = init.method || 'GET'
    this.headers = new MockHeaders(init.headers)
    this._body = init.body
    this.bodyUsed = false
  }

  async json() {
    this.bodyUsed = true
    return typeof this._body === 'string' ? JSON.parse(this._body) : this._body
  }

  async text() {
    this.bodyUsed = true
    return typeof this._body === 'string' ? this._body : JSON.stringify(this._body)
  }
}

class MockResponse {
  constructor(body, init = {}) {
    this._body = body
    this.status = init.status || 200
    this.statusText = init.statusText || ''
    this.ok = this.status >= 200 && this.status < 300
    this.headers = new MockHeaders(init.headers)
    this.bodyUsed = false
  }

  async json() {
    this.bodyUsed = true
    return typeof this._body === 'string' ? JSON.parse(this._body) : this._body
  }

  async text() {
    this.bodyUsed = true
    return typeof this._body === 'string' ? this._body : JSON.stringify(this._body)
  }

  clone() {
    return new MockResponse(this._body, {
      status: this.status,
      statusText: this.statusText,
      headers: this.headers,
    })
  }

  static json(data, init = {}) {
    const body = JSON.stringify(data)
    return new MockResponse(body, {
      ...init,
      headers: {
        ...init.headers,
        'content-type': 'application/json',
      },
    })
  }
}

// Set globals
global.Headers = MockHeaders
global.Request = MockRequest
global.Response = MockResponse
