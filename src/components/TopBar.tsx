// import { Monitor, Layers, LayoutGrid, Lock, PenSquare, FileText, Table, PieChart, Folder, Mail } from 'lucide-react'

// const NAV = [[Monitor, 'Dashboard'], [Layers, 'Apps'], [LayoutGrid, 'Widgets'], [Lock, 'Login & Error'], [PenSquare, 'UI'], [FileText, 'Forms'], [Table, 'Table'], [PieChart, 'Charts'], [Folder, 'Pages'], [Mail, 'Emails']] as const
// const SHORTCUTS = [MessageSquare, Mail, CheckSquare, Calendar, Star]
// const TOOLS = [Maximize, Bell, User, SlidersVertical]

interface Props { url: string; sending: boolean; onUrl: (v: string) => void; onGenerate: () => void }

export default function TopBar({ url, sending, onUrl, onGenerate }: Props) {
  return (
    <header className="top">
      <div className="bar">
        <b className="logo">YtBot</b>
        {/* <div className="icons shortcuts" aria-hidden>{SHORTCUTS.map((I, i) => <I key={i} size={20} />)}</div> */}
        <div className="url">
          <input value={url} placeholder="Paste a YouTube link" onChange={e => onUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onGenerate()} />
          
        </div>
        <button className="primary" onClick={onGenerate} disabled={sending || !url.trim()}>GENERATE</button>
        {/* <div className="icons tools" aria-hidden>{TOOLS.map((I, i) => <I key={i} size={20} />)}</div> */}
      </div>
      {/* <div className="nav" aria-hidden> */}
        {/* {NAV.map(([Icon, label], i) => <span key={label} className={i ? '' : 'on'}><Icon size={16} />{label}</span>)} */}
      {/* </div> */}
    </header>
  )
}