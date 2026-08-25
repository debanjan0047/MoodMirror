import { useState } from 'react'
import Auth from './components/Auth.jsx'
import Journal from './components/Journal.jsx'
import Insights from './components/Insights.jsx'
import ChatCompanion from './components/ChatCompanion.jsx'

const NAV_ITEMS = [
  { key: 'journal', label: 'Journal', icon: '📝' },
  { key: 'insights', label: 'Insights', icon: '📈' },
  { key: 'chat', label: 'Companion', icon: '💬' },
]

export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('journal')
  const [entries, setEntries] = useState([])

  const addEntry = (entry) => setEntries((prev) => [...prev, entry])

  if (!user) {
    return (
      <div className="app-shell">
        <div className="main-area" style={{ margin: '0 auto' }}>
          <Auth onAuth={setUser} />
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-orb" />
          <span className="brand-name">MoodMirror</span>
        </div>

        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${page === item.key ? 'active' : ''}`}
            onClick={() => setPage(item.key)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}

        <div className="sidebar-footer">
          Signed in as {user.name}
        </div>
      </aside>

      <main className="main-area">
        {page === 'journal' && (
          <Journal entries={entries} onAddEntry={addEntry} />
        )}
        {page === 'insights' && <Insights entries={entries} />}
        {page === 'chat' && <ChatCompanion />}
      </main>
    </div>
  )
}
