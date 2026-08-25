import { useState } from 'react'

const MOODS = [
  { key: 'happy', label: '🙂 Happy' },
  { key: 'calm', label: '😌 Calm' },
  { key: 'sad', label: '😔 Sad' },
  { key: 'anxious', label: '😟 Anxious' },
  { key: 'angry', label: '😠 Angry' },
]

export default function Journal({ entries, onAddEntry }) {
  const [text, setText] = useState('')
  const [mood, setMood] = useState('calm')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAddEntry({
      id: Date.now(),
      text: text.trim(),
      mood,
      date: new Date().toLocaleString(),
    })
    setText('')
  }

  return (
    <div>
      <h1 className="page-title">Journal</h1>
      <p className="page-subtitle">
        Write about your day. Entries are kept locally for now.
      </p>

      <div className="card journal-form">
        <form onSubmit={handleSubmit}>
          <label htmlFor="entry">What's on your mind?</label>
          <textarea
            id="entry"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Today I felt..."
          />

          <div className="mood-picker">
            {MOODS.map((m) => (
              <button
                type="button"
                key={m.key}
                className={`mood-chip ${mood === m.key ? 'selected' : ''}`}
                onClick={() => setMood(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button className="btn-primary" type="submit" style={{ width: 160 }}>
            Save entry
          </button>
        </form>
      </div>

      <div className="entry-list">
        {entries.length === 0 && (
          <div className="empty-state">
            No entries yet — write your first one above.
          </div>
        )}
        {entries.map((entry) => (
          <div className="entry-item" key={entry.id}>
            <div className="entry-meta">
              <span className="entry-mood">
                {MOODS.find((m) => m.key === entry.mood)?.label}
              </span>
              <span className="entry-date">{entry.date}</span>
            </div>
            <p className="entry-text">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
