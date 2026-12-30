import { useState } from 'react'
import { CirclePlus } from 'lucide-react'
import type { Video } from '../types'

interface Props { videos: Video[]; activeId: string | null; open: boolean; onSelect: (id: string | null) => void }
const TABS = ['All', 'Ready', 'Processing'] as const

export default function Sidebar({ videos, activeId, open, onSelect }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('All')
  const [query, setQuery] = useState('')
  const shown = videos.filter(v => (tab === 'All' || v.status === tab.toLowerCase()) &&
    v.title.toLowerCase().includes(query.toLowerCase()))
  return (
    <aside className={`card left ${open ? 'open' : ''}`}>
      {/* <div className="head icons" aria-hidden><MessageCircle /><Phone /><Mail /><Users /><User /></div> */}
      <div className="title"><h2>Chats</h2>
        <button className="plain" aria-label="New chat" onClick={() => onSelect(null)}><CirclePlus size={26} /></button></div>
      <div className="tabs">{TABS.map(t => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      <input className="search" value={query} placeholder="Search" onChange={e => setQuery(e.target.value)} />
      <div className="list">
        {!shown.length && <p className="muted">No videos here yet.</p>}
        {shown.map(v => (
          <button key={v.id} className={`item ${v.id === activeId ? 'active' : ''}`} onClick={() => onSelect(v.id)}>
            {v.thumbnail ? <img src={v.thumbnail} alt="" /> : <span className="avatar" />}
            <span><b>{v.title}</b><small>{v.channel || v.status}</small></span>
          </button>
        ))}
      </div>
    </aside>
  )
}