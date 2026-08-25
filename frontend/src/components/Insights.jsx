import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const MOOD_SCORE = {
  happy: 5,
  calm: 4,
  sad: 2,
  anxious: 2,
  angry: 1,
}

// Placeholder trend data — will be replaced by real aggregated
// entries from the backend once the emotion-analysis service exists.
const FALLBACK_TREND = [
  { day: 'Mon', score: 3 },
  { day: 'Tue', score: 4 },
  { day: 'Wed', score: 2 },
  { day: 'Thu', score: 3 },
  { day: 'Fri', score: 5 },
  { day: 'Sat', score: 4 },
  { day: 'Sun', score: 4 },
]

export default function Insights({ entries }) {
  const trend =
    entries.length > 0
      ? entries
          .slice(-7)
          .map((e, i) => ({
            day: `#${i + 1}`,
            score: MOOD_SCORE[e.mood] ?? 3,
          }))
      : FALLBACK_TREND

  const avg =
    entries.length > 0
      ? (
          entries.reduce((sum, e) => sum + (MOOD_SCORE[e.mood] ?? 3), 0) /
          entries.length
        ).toFixed(1)
      : '3.6'

  return (
    <div>
      <h1 className="page-title">Insights</h1>
      <p className="page-subtitle">
        A quick look at how your mood has been trending.
      </p>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{entries.length}</div>
          <div className="stat-label">Total entries</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{avg} / 5</div>
          <div className="stat-label">Average mood score</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {entries.length > 0
              ? entries[entries.length - 1].mood
              : '—'}
          </div>
          <div className="stat-label">Most recent mood</div>
        </div>
      </div>

      <div className="card" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#383a5c" />
            <XAxis dataKey="day" stroke="#9d9cc2" fontSize={12} />
            <YAxis domain={[0, 5]} stroke="#9d9cc2" fontSize={12} />
            <Tooltip
              contentStyle={{
                background: '#292b4a',
                border: '1px solid #383a5c',
                borderRadius: 8,
                color: '#f1eff9',
              }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#f2a6b0"
              strokeWidth={2.5}
              dot={{ fill: '#f2a6b0', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {entries.length === 0 && (
        <p className="auth-note" style={{ marginTop: 12 }}>
          Showing sample data — add journal entries to see your real trend.
        </p>
      )}
    </div>
  )
}
