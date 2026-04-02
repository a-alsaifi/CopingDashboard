const summary = {
  total_examples: 302,
  correct_predictions: 143,
  incorrect_predictions: 159,
  accuracy_percent: 47.35,
  unique_labels: ['Negative', 'Negative, Positive', 'Positive', 'Unknown'],
  ground_truth_distribution: {
    'Negative, Positive': 113,
    Positive: 93,
    Negative: 96,
  },
  prediction_distribution: {
    'Negative, Positive': 181,
    Positive: 84,
    Negative: 30,
    Unknown: 7,
  },
}

export default function Results() {
  const gt = summary.ground_truth_distribution
  const pred = summary.prediction_distribution
  const total = summary.total_examples
  const maxPred = Math.max(...Object.values(pred))

  return (
    <div>
      <div className="page-header animate-in">
        <h2>Results</h2>
        <p>
          Validation results from the latest fine-tuning run. Results are from
          the 302-sample test split.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="stat-grid">
        <div className="glass-card stat-card animate-in delay-1">
          <div className="stat-label">Accuracy</div>
          <div className="stat-value" style={{ color: 'var(--amber)' }}>
            {summary.accuracy_percent}%
          </div>
          <div className="stat-sub">{summary.correct_predictions} / {total} correct</div>
        </div>
        <div className="glass-card stat-card animate-in delay-2">
          <div className="stat-label">Total Evaluated</div>
          <div className="stat-value" style={{ color: 'var(--cyan)' }}>{total}</div>
          <div className="stat-sub">test set samples</div>
        </div>
        <div className="glass-card stat-card animate-in delay-3">
          <div className="stat-label">Correct</div>
          <div className="stat-value" style={{ color: 'var(--teal)' }}>
            {summary.correct_predictions}
          </div>
          <div className="stat-sub">matched ground truth</div>
        </div>
        <div className="glass-card stat-card animate-in delay-4">
          <div className="stat-label">Errors</div>
          <div className="stat-value" style={{ color: 'var(--rose)' }}>
            {summary.incorrect_predictions}
          </div>
          <div className="stat-sub">misclassified + unknown</div>
        </div>
      </div>

      {/* Accuracy Gauge */}
      <div className="section">
        <div className="section-title animate-in delay-3">Accuracy Gauge</div>
        <div className="glass-card animate-in delay-4" style={{ padding: 'var(--space-2xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <GaugeChart value={summary.accuracy_percent} />
          </div>
        </div>
      </div>

      {/* Prediction vs Ground Truth */}
      <div className="section">
        <div className="section-title animate-in delay-5">Prediction Distribution vs Ground Truth</div>
        <div className="grid-2">
          {/* Ground Truth */}
          <div className="glass-card animate-in delay-5">
            <div style={{
              padding: 'var(--space-md) var(--space-lg)',
              borderBottom: '1px solid var(--glass-border)',
            }}>
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}>
                Ground Truth
              </div>
            </div>
            <div className="bar-chart">
              {Object.entries(gt).map(([label, count]) => (
                <div key={label} className="bar-row">
                  <div className="bar-label">{label}</div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${
                        label.includes('Positive') && label.includes('Negative')
                          ? 'bar-fill-amber'
                          : label === 'Positive'
                            ? 'bar-fill-teal'
                            : 'bar-fill-rose'
                      }`}
                      style={{ width: `${(count / total) * 100}%` }}
                    >
                      <span className="bar-value">{count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Predictions */}
          <div className="glass-card animate-in delay-6">
            <div style={{
              padding: 'var(--space-md) var(--space-lg)',
              borderBottom: '1px solid var(--glass-border)',
            }}>
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}>
                Model Predictions
              </div>
            </div>
            <div className="bar-chart">
              {Object.entries(pred).map(([label, count]) => (
                <div key={label} className="bar-row">
                  <div className="bar-label">{label}</div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${
                        label === 'Unknown'
                          ? 'bar-fill-violet'
                          : label.includes('Positive') && label.includes('Negative')
                            ? 'bar-fill-amber'
                            : label === 'Positive'
                              ? 'bar-fill-teal'
                              : 'bar-fill-rose'
                      }`}
                      style={{ width: `${(count / maxPred) * 100}%` }}
                    >
                      <span className="bar-value">{count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Observations */}
      <div className="section">
        <div className="section-title animate-in delay-7">Key Observations</div>
        <div className="glass-card animate-in delay-8" style={{ padding: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {[
              {
                icon: '!',
                color: 'var(--amber)',
                text: 'Model heavily over-predicts "Negative, Positive" (181 vs 113 ground truth) — bias toward dual-label classification.',
              },
              {
                icon: '↓',
                color: 'var(--rose)',
                text: 'Severe under-prediction of "Negative" standalone (30 vs 96 ground truth) — model struggles to identify pure negative coping.',
              },
              {
                icon: '?',
                color: 'var(--violet)',
                text: '7 "Unknown" predictions indicate cases where the model failed to produce a valid classification label.',
              },
              {
                icon: '→',
                color: 'var(--cyan)',
                text: 'Next steps: experiment with class-balanced sampling, adjust system prompt, or try weighted loss to correct label imbalance.',
              },
            ].map((obs, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 'var(--space-md)',
                  alignItems: 'flex-start',
                  padding: 'var(--space-sm) 0',
                }}
              >
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: obs.color + '18',
                  border: `1px solid ${obs.color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: obs.color,
                  flexShrink: 0,
                }}>
                  {obs.icon}
                </div>
                <div style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  paddingTop: '3px',
                }}>
                  {obs.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Future Results Placeholder */}
      <div className="section">
        <div className="section-title animate-in delay-8">Fine-tuning Metrics</div>
        <div className="glass-card animate-in delay-8">
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 16l4-6 4 4 5-8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Training loss curves coming soon</h3>
            <p>
              Training metrics (loss, learning rate, gradient norms) will appear
              here once logged from the Colab training runs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function GaugeChart({ value }) {
  const radius = 80
  const strokeWidth = 14
  const circumference = Math.PI * radius // semi-circle
  const progress = (value / 100) * circumference

  return (
    <svg width="200" height="130" viewBox="0 0 200 130">
      {/* Background arc */}
      <path
        d="M 20 110 A 80 80 0 0 1 180 110"
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Progress arc */}
      <path
        d="M 20 110 A 80 80 0 0 1 180 110"
        fill="none"
        stroke="url(#gaugeGradient)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${progress} ${circumference}`}
        style={{ transition: 'stroke-dasharray 1.5s ease' }}
      />
      <defs>
        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--rose)" />
          <stop offset="50%" stopColor="var(--amber)" />
          <stop offset="100%" stopColor="var(--teal)" />
        </linearGradient>
      </defs>
      {/* Value */}
      <text x="100" y="95" textAnchor="middle" fill="var(--text-primary)" fontSize="28" fontWeight="700" fontFamily="var(--font-display)">
        {value}%
      </text>
      <text x="100" y="115" textAnchor="middle" fill="var(--text-tertiary)" fontSize="10" fontFamily="var(--font-mono)">
        accuracy
      </text>
    </svg>
  )
}
