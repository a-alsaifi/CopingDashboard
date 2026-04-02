import { useState } from 'react'

const datasets = [
  {
    name: 'Reddit Mental Health',
    file: 'reddit_mental_health_sample_1000.xlsx',
    source: 'Reddit',
    samples: 1000,
    format: 'Excel → JSONL',
    labels: ['Positive', 'Negative', 'Both'],
    status: 'processed',
    description: 'Annotated Reddit posts from mental health subreddits with coping strategy labels.',
  },
  {
    name: 'Twitter Coping (PeerJ)',
    file: 'coping_twitter_dataset_peerj.xlsx',
    source: 'Twitter',
    samples: '~760',
    format: 'Excel',
    labels: ['Positive', 'Negative'],
    status: 'raw',
    description: 'Published dataset of coping strategies identified in tweets, from PeerJ study.',
  },
  {
    name: 'Agreement Sample',
    file: 'coping_type_agreement_sample_760.xlsx',
    source: 'Multi-annotator',
    samples: 760,
    format: 'Excel',
    labels: ['Positive', 'Negative', 'Both'],
    status: 'raw',
    description: 'Inter-annotator agreement data for coping type classification quality assessment.',
  },
  {
    name: 'MHC Tweets + Predictions',
    file: 'annotated_mhc_tweets_with_predictions.csv',
    source: 'Twitter',
    samples: '—',
    format: 'CSV',
    labels: ['Positive', 'Negative'],
    status: 'annotated',
    description: 'Mental health condition tweets with model predictions overlaid on human annotations.',
  },
]

const processedFiles = [
  { name: 'reddit_mental_health_finetune.jsonl', desc: 'Standard chat-format', records: '~1000' },
  { name: 'reddit_mental_health_finetune_basic.jsonl', desc: 'Basic system/user/assistant', records: '~1000' },
  { name: 'reddit_mental_health_finetune_detailed.jsonl', desc: 'Per-rater annotations', records: '~1000' },
]

const splits = [
  { name: 'train_mental_health.jsonl', split: 'Train', ratio: '70%', seed: 42 },
  { name: 'test_mental_health.jsonl', split: 'Test', ratio: '30%', seed: 42 },
]

export default function Datasets() {
  const [expandedIdx, setExpandedIdx] = useState(null)

  return (
    <div>
      <div className="page-header animate-in">
        <h2>Datasets</h2>
        <p>
          Source datasets, transformations, and train/test splits used across
          all fine-tuning experiments.
        </p>
      </div>

      {/* Stats */}
      <div className="stat-grid">
        <div className="glass-card stat-card animate-in delay-1">
          <div className="stat-label">Raw Sources</div>
          <div className="stat-value" style={{ color: 'var(--cyan)' }}>4</div>
          <div className="stat-sub">Reddit + Twitter</div>
        </div>
        <div className="glass-card stat-card animate-in delay-2">
          <div className="stat-label">Processed Variants</div>
          <div className="stat-value" style={{ color: 'var(--violet)' }}>3</div>
          <div className="stat-sub">JSONL chat format</div>
        </div>
        <div className="glass-card stat-card animate-in delay-3">
          <div className="stat-label">Train Samples</div>
          <div className="stat-value" style={{ color: 'var(--teal)' }}>~700</div>
          <div className="stat-sub">70% split · seed=42</div>
        </div>
        <div className="glass-card stat-card animate-in delay-4">
          <div className="stat-label">Test Samples</div>
          <div className="stat-value" style={{ color: 'var(--amber)' }}>302</div>
          <div className="stat-sub">30% split · seed=42</div>
        </div>
      </div>

      {/* Raw Datasets */}
      <div className="section">
        <div className="section-title animate-in delay-3">Raw Datasets</div>
        <div className="glass-card animate-in delay-4">
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dataset</th>
                  <th>Source</th>
                  <th>Samples</th>
                  <th>Format</th>
                  <th>Labels</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {datasets.map((d, i) => (
                  <tr
                    key={d.file}
                    onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {d.name}
                      </div>
                      <div style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-tertiary)',
                        marginTop: '2px',
                      }}>
                        {d.file}
                      </div>
                      {expandedIdx === i && (
                        <div style={{
                          fontSize: '0.78rem',
                          color: 'var(--text-secondary)',
                          marginTop: '8px',
                          lineHeight: 1.5,
                          maxWidth: '400px',
                        }}>
                          {d.description}
                        </div>
                      )}
                    </td>
                    <td>{d.source}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{d.samples}</td>
                    <td>
                      <span className="tag tag-cyan">{d.format}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {d.labels.map((l) => (
                          <span
                            key={l}
                            className={`tag ${l === 'Positive' ? 'tag-teal' : l === 'Negative' ? 'tag-rose' : 'tag-amber'}`}
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className={`tag ${
                        d.status === 'processed' ? 'tag-teal' :
                        d.status === 'annotated' ? 'tag-violet' : 'tag-amber'
                      }`}>
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Label Distribution */}
      <div className="section">
        <div className="section-title animate-in delay-5">Ground Truth Distribution (Test Set)</div>
        <div className="grid-2">
          <div className="glass-card animate-in delay-5">
            <div className="bar-chart">
              <div className="bar-row">
                <div className="bar-label">Negative, Positive</div>
                <div className="bar-track">
                  <div className="bar-fill bar-fill-amber" style={{ width: '37.4%' }}>
                    <span className="bar-value">113</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <div className="bar-label">Negative</div>
                <div className="bar-track">
                  <div className="bar-fill bar-fill-rose" style={{ width: '31.8%' }}>
                    <span className="bar-value">96</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <div className="bar-label">Positive</div>
                <div className="bar-track">
                  <div className="bar-fill bar-fill-teal" style={{ width: '30.8%' }}>
                    <span className="bar-value">93</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card animate-in delay-6">
            <DonutChart
              data={[
                { label: 'Neg + Pos', value: 113, color: 'var(--amber)' },
                { label: 'Negative', value: 96, color: 'var(--rose)' },
                { label: 'Positive', value: 93, color: 'var(--teal)' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Processed Files */}
      <div className="section">
        <div className="section-title animate-in delay-6">Processed Files</div>
        <div className="glass-card animate-in delay-7">
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>File</th>
                  <th>Description</th>
                  <th>Records</th>
                </tr>
              </thead>
              <tbody>
                {processedFiles.map((f) => (
                  <tr key={f.name}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                      {f.name}
                    </td>
                    <td>{f.desc}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{f.records}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Splits */}
      <div className="section">
        <div className="section-title animate-in delay-7">Train / Test Splits</div>
        <div className="glass-card animate-in delay-8">
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>File</th>
                  <th>Split</th>
                  <th>Ratio</th>
                  <th>Seed</th>
                </tr>
              </thead>
              <tbody>
                {splits.map((s) => (
                  <tr key={s.name}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                      {s.name}
                    </td>
                    <td>
                      <span className={`tag ${s.split === 'Train' ? 'tag-cyan' : 'tag-violet'}`}>
                        {s.split}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{s.ratio}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{s.seed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const radius = 60
  const strokeWidth = 20
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="donut-container">
      <svg className="donut-svg" viewBox="0 0 160 160">
        {data.map((d, i) => {
          const pct = d.value / total
          const dashArray = `${circumference * pct} ${circumference * (1 - pct)}`
          const dashOffset = -circumference * offset
          offset += pct
          return (
            <circle
              key={i}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              opacity="0.7"
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: '80px 80px',
                transition: 'stroke-dasharray 1s ease',
              }}
            />
          )
        })}
        <text x="80" y="76" textAnchor="middle" fill="var(--text-primary)" fontSize="22" fontWeight="700" fontFamily="var(--font-display)">
          {total}
        </text>
        <text x="80" y="94" textAnchor="middle" fill="var(--text-tertiary)" fontSize="10" fontFamily="var(--font-mono)">
          samples
        </text>
      </svg>
      <div className="donut-legend">
        {data.map((d, i) => (
          <div key={i} className="donut-legend-item">
            <div className="donut-legend-dot" style={{ background: d.color }} />
            <span>
              {d.label}{' '}
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>
                ({((d.value / total) * 100).toFixed(1)}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
