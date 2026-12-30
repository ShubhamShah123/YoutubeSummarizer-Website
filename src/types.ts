export interface Video {
  id: string
  status: 'processing' | 'ready' | 'failed'
  title: string
  channel: string
  duration: number
  upload_date: string
  thumbnail: string
  summary: string
  error: string
}
export interface Message { role: 'user' | 'assistant'; content: string }
export interface VideoRequest { url: string }
export interface ChatRequest { message: string }