const models = [
  {
    name: 'Llama 3.1 8B',
    color: 'cyan',
    params: '8B',
    loraR: 32,
    loraAlpha: 64,
    seqLen: '16,384',
    batchSize: 8,
    epochs: 3,
    lr: '2e-4',
    format: 'Alpaca',
    accuracy: null,
    notes: 'Higher LoRA rank, larger context window, multi-epoch training. Optimized for A100 GPU.',
  },
  {
    name: 'GPT-OSS 20B',
    color: 'violet',
    params: '20B',
    loraR: 8,
    loraAlpha: 16,
    seqLen: '1,024',
    batchSize: 1,
    epochs: 1,
    lr: '2e-4',
    format: 'Chat',
    accuracy: '47.35%',
    notes: 'Evaluated model. Lower LoRA rank due to memory constraints, short context, single epoch.',
  },
]

const configKeys = [
  { key: 'Parameters', get: (m) => m.params },
  { key: 'LoRA Rank (r)', get: (m) => m.loraR },
  { key: 'LoRA Alpha', get: (m) => m.loraAlpha },
  { key: 'Max Seq Length', get: (m) => m.seqLen },
  { key: 'Batch Size', get: (m) => m.batchSize },
  { key: 'Epochs', get: (m) => m.epochs },
  { key: 'Learning Rate', get: (m) => m.lr },
  { key: 'Prompt Format', get: (m) => m.format },
  { key: 'Test Accuracy', get: (m) => m.accuracy || '—' },
]

const radarMetrics = [
  { label: 'Model Size', llama: 0.4, gpt: 1.0 },
  { label: 'LoRA Capacity', llama: 1.0, gpt: 0.25 },
  { label: 'Context Window', llama: 1.0, gpt: 0.06 },
  { label: 'Batch Size', llama: 1.0, gpt: 0.125 },
  { label: 'Train Duration', llama: 1.0, gpt: 0.33 },
]

export default function Comparisons() {
  return (
    <div>
      <div className="page-header animate-in">
        <h2>Comparisons</h2>
        <p>
          Side-by-side comparison of model configurations, training parameters,
          and relative capacity between Llama 3.1 8B and GPT-OSS 20B.
        </p>
      </div>

      {/* Model Headers */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-2xl)' }}>
        {models.map((m, i) => (
          <div key={m.name} className={`glass-card animate-in delay-${i + 1}`} style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: `var(--${m.color})`,
                  letterSpacing: '-0.02em',
                }}>
                  {m.name}
                </h3>
                <div style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-tertiary)',
                  fontFamily: 'var(--font-mono)',
                  marginTop: '4px',
                }}>
                  {m.params} parameters
                </div>
              </div>
              <div style={{
                fontSize: '1.6rem',
                fontWeight: 800,
                color: `var(--${m.color})`,
                opacity: 0.15,
                fontFamily: 'var(--font-display)',
              }}>
                {m.params}
              </div>
            </div>
            <div style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: 'var(--space-md)',
              lineHeight: 1.5,
            }}>
              {m.notes}
            </div>
          </div>
        ))}
      </div>

      {/* Config Comparison Table */}
      <div className="section">
        <div className="section-title animate-in delay-3">Configuration Comparison</div>
        <div className="glass-card animate-in delay-4">
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>
                    <span style={{ color: 'var(--cyan)' }}>Llama 3.1 8B</span>
                  </th>
                  <th>
                    <span style={{ color: 'var(--violet)' }}>GPT-OSS 20B</span>
                  </th>
                  <th>Delta</th>
                </tr>
              </thead>
              <tbody>
                {configKeys.map((row) => {
                  const v1 = row.get(models[0])
                  const v2 = row.get(models[1])
                  const isDiff = String(v1) !== String(v2)
                  return (
                    <tr key={row.key}>
                      <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {row.key}
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{v1}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{v2}</td>
                      <td>
                        {isDiff ? (
                          <span className="tag tag-amber" style={{ fontSize: '0.65rem' }}>
                            differs
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>
                            same
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Visual Comparison: Radar-like bars */}
      <div className="section">
        <div className="section-title animate-in delay-5">Relative Capacity (Normalized)</div>
        <div className="glass-card animate-in delay-6" style={{ padding: 'var(--space-lg)' }}>
          <div style={{
            display: 'flex',
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-lg)',
            justifyContent: 'flex-end',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
              <div style={{ width: 12, height: 4, borderRadius: 2, background: 'var(--cyan)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>Llama 3.1 8B</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
              <div style={{ width: 12, height: 4, borderRadius: 2, background: 'var(--violet)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>GPT-OSS 20B</span>
            </div>
          </div>

          {radarMetrics.map((m) => (
            <div key={m.label} style={{ marginBottom: 'var(--space-md)' }}>
              <div style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                {m.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{
                  height: 16,
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${m.llama * 100}%`,
                    background: 'linear-gradient(90deg, rgba(0,229,255,0.4), rgba(0,229,255,0.15))',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'width 1s var(--ease-out-expo)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: '6px',
                  }}>
                    <span style={{
                      fontSize: '0.6rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--cyan)',
                      fontWeight: 600,
                    }}>
                      {(m.llama * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div style={{
                  height: 16,
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${m.gpt * 100}%`,
                    background: 'linear-gradient(90deg, rgba(179,136,255,0.4), rgba(179,136,255,0.15))',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'width 1s var(--ease-out-expo)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: '6px',
                  }}>
                    <span style={{
                      fontSize: '0.6rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--violet)',
                      fontWeight: 600,
                    }}>
                      {(m.gpt * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Differences */}
      <div className="section">
        <div className="section-title animate-in delay-7">Key Differences</div>
        <div className="grid-3">
          {[
            {
              title: 'LoRA Capacity',
              detail: '4x higher rank in Llama (32 vs 8)',
              desc: 'Higher rank allows the adapter to learn more complex patterns, at the cost of more trainable parameters.',
              color: 'cyan',
            },
            {
              title: 'Context Window',
              detail: '16x longer in Llama (16K vs 1K)',
              desc: 'Llama can process much longer posts in full, while GPT-OSS may truncate longer Reddit submissions.',
              color: 'violet',
            },
            {
              title: 'Training Depth',
              detail: '3 epochs vs 1 epoch',
              desc: 'Llama sees the training data 3 times, potentially improving generalization but risking overfit on small datasets.',
              color: 'teal',
            },
          ].map((d, i) => (
            <div key={d.title} className={`glass-card animate-in delay-${i + 7}`} style={{ padding: 'var(--space-lg)' }}>
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: `var(--${d.color})`,
                marginBottom: '4px',
              }}>
                {d.title}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-primary)',
                marginBottom: 'var(--space-sm)',
              }}>
                {d.detail}
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
              }}>
                {d.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Llama Results Placeholder */}
      <div className="section">
        <div className="section-title animate-in delay-8">Head-to-Head Results</div>
        <div className="glass-card animate-in delay-8">
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0H5a2 2 0 01-2-2v-4m6 6h10a2 2 0 002-2v-4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 9h18M3 15h18" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Awaiting Llama 3.1 8B evaluation results</h3>
            <p>
              Once both models are evaluated on the same test set, a direct
              accuracy / F1 / precision / recall comparison will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
