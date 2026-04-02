import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Datasets from './pages/Datasets'
import Architecture from './pages/Architecture'
import Results from './pages/Results'
import Comparisons from './pages/Comparisons'

const navItems = [
  {
    label: 'Navigation',
    items: [
      { to: '/datasets', name: 'Datasets', icon: <DataIcon /> },
      { to: '/architecture', name: 'Architecture', icon: <ArchIcon /> },
      { to: '/results', name: 'Results', icon: <ResultIcon /> },
      { to: '/comparisons', name: 'Comparisons', icon: <CompareIcon /> },
    ],
  },
]

export default function App() {
  return (
    <>
      {/* Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-blob" />
        <div className="aurora-blob" />
        <div className="aurora-blob" />
        <div className="aurora-blob" />
      </div>

      <div className="dashboard-layout">
        <nav className="sidebar">
          <div className="sidebar-logo">
            <h1>Coping Classifier</h1>
            <p>Experiment Dashboard</p>
          </div>

          {navItems.map((section) => (
            <div key={section.label}>
              <div className="nav-section-label">{section.label}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {item.icon}
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          ))}

          <div style={{ flex: 1 }} />

          <div style={{
            padding: 'var(--space-md)',
            borderTop: '1px solid var(--glass-border)',
            marginTop: 'var(--space-md)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-sm)',
            }}>
              <div className="pulse-dot" style={{ background: 'var(--teal)' }} />
              <span style={{
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-tertiary)',
              }}>
                HBKU Research
              </span>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/datasets" replace />} />
            <Route path="/datasets" element={<Datasets />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/results" element={<Results />} />
            <Route path="/comparisons" element={<Comparisons />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

/* ── Inline SVG Icons ── */

function DataIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  )
}

function ArchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="8" y="14" width="8" height="7" rx="1.5" />
      <path d="M6.5 10v2.5a1.5 1.5 0 001.5 1.5" />
      <path d="M17.5 10v2.5a1.5 1.5 0 01-1.5 1.5" />
    </svg>
  )
}

function ResultIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 16l4-6 4 4 5-8" />
    </svg>
  )
}

function CompareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0H5a2 2 0 01-2-2v-4m6 6h10a2 2 0 002-2v-4" />
      <path d="M3 9h18M3 15h18" />
    </svg>
  )
}
