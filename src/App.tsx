import { useEffect, useRef, useState } from 'react'
import { api } from './api'
import Chat from './components/Chat'
import Details from './components/Details'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import type { Video } from './types'
import './App.css'

export default function App() {
  const [videos, setVideos] = useState<Video[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [drawer, setDrawer] = useState<'left' | 'right' | null>(null)
  const player = useRef<HTMLIFrameElement>(null)
  const active = videos.find(v => v.id === activeId)
  const pending = videos.some(v => v.status === 'processing')

  const refresh = () => api.videos().then(setVideos).catch((e: Error) => setError(e.message))
  useEffect(() => { refresh() }, [])
  useEffect(() => {
    if (!pending) return
    const timer = setInterval(refresh, 2500)
    return () => clearInterval(timer)
  }, [pending])

  async function generate() {
    if (!url.trim() || sending) return
    setSending(true); setError('')
    try {
      const video = await api.create(url)
      setVideos(list => [video, ...list.filter(v => v.id !== video.id)])
      setActiveId(video.id); setUrl('')
    } catch (e) { setError((e as Error).message) }
    finally { setSending(false) }
  }

  const command = (func: string, args: unknown[] = []) =>
    player.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube.com'
    )

  const seek = (s: number) => {
    command('seekTo', [s, true])
    command('playVideo')
  }
  const select = (id: string | null) => { setActiveId(id); setDraft(''); setError(''); setDrawer(null) }

  return (
    <div className="app">
      <TopBar url={url} sending={sending} onUrl={setUrl} onGenerate={generate} />
      <nav className="toggles">
        <button onClick={() => setDrawer(drawer === 'left' ? null : 'left')}>Chats</button>
        <button onClick={() => setDrawer(drawer === 'right' ? null : 'right')}>Details</button>
      </nav>
      {error && <p className="error">{error}</p>}
      <div className="layout">
      <Sidebar videos={videos} activeId={activeId} open={drawer === 'left'} onSelect={select} />
      <main className="card">
        {!active && <div className="empty"><h2>Ask a video anything</h2><p className="muted">Paste a YouTube link at the top, then select Generate.</p></div>}
        {active && <>
          <div className="head">
            {active.thumbnail && <img className="round" src={active.thumbnail} alt="" />}
            <div className="who-video"><b>{active.title}</b><small>{active.channel}</small></div>
          </div>
          
          {active.status === 'processing' && <div className="empty"><div className="spinner" /><p>Reading the transcript and writing a summary</p></div>}
          {active.status === 'failed' && <p className="error">{active.error} Paste the link again to retry.</p>}
          {active.status === 'ready' && <Chat key={active.id} videoId={active.id} draft={draft} onDraft={setDraft} onSeek={seek} />}
        </>}
      </main>
      <Details video={active} open={drawer === 'right'} onAsk={q => { setDraft(q); setDrawer(null) }} playerRef={player}/>
      </div>
    </div>
  )
}