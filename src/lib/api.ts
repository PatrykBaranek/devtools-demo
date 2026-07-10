export const API_BASE = 'https://jsonplaceholder.typicode.com'

export async function fetcher<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    const error = new Error('Request failed') as Error & { status?: number }
    error.status = res.status
    throw error
  }
  return res.json() as Promise<T>
}

export interface SwrUser {
  id: number
  name: string
  email: string
  company: { name: string }
}

export interface SwrPost {
  id: number
  userId: number
  title: string
  body: string
}
