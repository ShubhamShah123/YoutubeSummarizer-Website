import type { RefObject } from 'react'
import type { Video } from '../types'

const QUESTIONS = [
  'What are the key points?',
  'What is the main takeaway?',
  'Which moments should I watch?'
]

interface Props {
  video?: Video
  open: boolean
  onAsk: (q: string) => void
  playerRef: RefObject<HTMLIFrameElement | null>
}

export default function Details({ video, open, onAsk, playerRef }: Props) {
  const length = video?.duration
    ? new Date(video.duration * 1000).toISOString().slice(11, 19)
    : 'Unknown'

  return (
    <aside className={`card right ${open ? 'open' : ''}`}>
      <h2>Video details</h2>

      {!video ? (
        <p className="muted">Details and summary show here.</p>
      ) : (
        <>
          <div className="video-player">
            <iframe
              ref={playerRef}
              key={video.id}
              src={`https://www.youtube.com/embed/${video.id}?enablejsapi=1&origin=${window.location.origin}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <b>{video.title}</b>

          <dl>
            <dt>Channel</dt>
            <dd>{video.channel || 'Unknown'}</dd>

            <dt>Duration</dt>
            <dd>{length}</dd>

            <dt>Uploaded</dt>
            <dd>{video.upload_date || 'Unknown'}</dd>
          </dl>

          <h2>Summary</h2>
          <p className="summary">
            {video.summary || 'Not available yet.'}
          </p>

          {video.status === 'ready' && (
            <>
              <h2>Suggestions</h2>

              {QUESTIONS.map(q => (
                <div key={q} className="suggest">
                  {q}
                  <button className="primary" onClick={() => onAsk(q)}>
                    Ask
                  </button>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </aside>
  )
}
