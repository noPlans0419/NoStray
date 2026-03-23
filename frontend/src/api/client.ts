const DEFAULT_API_BASE = 'http://localhost:8000'

function getApiBase(): string {
  const envBase = (import.meta as any).env?.VITE_API_URL as string | undefined
  return (envBase && envBase.trim()) || DEFAULT_API_BASE
}

export class ApiError extends Error {
  status: number
  body?: unknown

  constructor(message: string, status: number, body?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const base = getApiBase()
  const url = path.startsWith('http') ? path : `${base}${path}`

  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  })

  const contentType = res.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')
  const body = isJson ? await res.json().catch(() => undefined) : await res.text().catch(() => undefined)

  if (!res.ok) {
    throw new ApiError(`Request failed: ${res.status}`, res.status, body)
  }

  return body as T
}

