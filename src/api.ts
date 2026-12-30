import type { ChatRequest, Message, Video, VideoRequest } from './types'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

async function request<T>(path: string, body?: VideoRequest | ChatRequest): Promise<T> {
  const res = await fetch(`${BASE}/api${path}`, body && {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  }).catch(() => { throw new Error('Can’t reach the server. Check that the backend is running.') })
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error(typeof data?.detail === 'string' ? data.detail : 'The request failed.')
  }
  return res.json() as Promise<T>
}

export const api = {
  videos: () => request<Video[]>('/videos'),
  create: (url: string) => request<Video>('/videos', { url }),
  messages: (id: string) => request<Message[]>(`/videos/${id}/messages`),
  send: (id: string, message: string) => request<Message>(`/videos/${id}/messages`, { message }),
}