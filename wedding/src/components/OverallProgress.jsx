import './OverallProgress.css'

export default function OverallProgress({ categories }) {
  const total = categories.reduce((sum, cat) => sum + cat.tasks.length, 0)
  const done = categories.reduce((sum, cat) => sum + cat.tasks.filter(t => t.done).length, 0)
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="overall-progress">
      <div className="overall-ring-wrap">
        <svg className="overall-ring" width="140" height="140" viewBox="0 0 140 140">
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke="var(--cream)"
            strokeWidth="14"
          />
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke="var(--gold)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 70 70)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <div className="overall-ring-label">
          <span className="overall-pct">{pct}%</span>
          <span className="overall-sub">complete</span>
        </div>
      </div>
      <div className="overall-stats">
        <div className="stat">
          <span className="stat-value">{done}</span>
          <span className="stat-label">tasks done</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">{total - done}</span>
          <span className="stat-label">remaining</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">total tasks</span>
        </div>
      </div>
    </div>
  )
}
