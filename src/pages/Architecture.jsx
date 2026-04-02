const models = [
  {
    name: 'Llama 3.1 8B',
    framework: 'Unsloth + SFTTrainer',
    format: 'Alpaca',
    notebook: 'llama3_8b_alpaca_finetuning.ipynb',
    config: {
      max_seq_length: 16384,
      lora_r: 32,
      lora_alpha: 64,
      target_modules: ['q_proj', 'k_proj', 'v_proj', 'o_proj', 'gate_proj', 'up_proj', 'down_proj'],
      per_device_train_batch_size: 8,
      num_train_epochs: 3,
      learning_rate: '2e-4',
      output_dir: 'outputs',
    },
    color: 'cyan',
    status: 'trained',
  },
  {
    name: 'GPT-OSS 20B',
    framework: 'Unsloth + SFTTrainer',
    format: 'Chat (system/user/assistant)',
    notebook: 'gpt_oss_20b_finetuning.ipynb',
    config: {
      max_seq_length: 1024,
      lora_r: 8,
      lora_alpha: 16,
      target_modules: ['q_proj', 'k_proj', 'v_proj', 'o_proj', 'gate_proj', 'up_proj', 'down_proj'],
      per_device_train_batch_size: 1,
      num_train_epochs: 1,
      learning_rate: '2e-4',
      output_dir: 'outputs',
    },
    color: 'violet',
    status: 'trained',
  },
]

const pipeline = [
  { title: 'Raw Data', sub: 'Excel / CSV', color: 'var(--amber)' },
  { title: 'Transform', sub: 'reddit_to_jsonl.py', color: 'var(--cyan)' },
  { title: 'Split', sub: 'split_dataset.py', color: 'var(--teal)' },
  { title: 'Fine-tune', sub: 'Unsloth + LoRA', color: 'var(--violet)' },
  { title: 'Evaluate', sub: 'Validation Set', color: 'var(--rose)' },
  { title: 'Report', sub: 'generate_report.py', color: 'var(--amber)' },
]

export default function Architecture() {
  return (
    <div>
      <div className="page-header animate-in">
        <h2>Architecture</h2>
        <p>
          Model configurations, LoRA parameters, and the end-to-end training
          pipeline for coping strategy classification.
        </p>
      </div>

      {/* Pipeline Flow */}
      <div className="section">
        <div className="section-title animate-in delay-1">Training Pipeline</div>
        <div className="glass-card animate-in delay-2">
          <div className="arch-flow">
            {pipeline.map((step, i) => (
              <div key={step.title} style={{ display: 'contents' }}>
                {i > 0 && (
                  <div className="arch-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14m-4-4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
                <div
                  className="arch-node glass"
                  style={{ borderColor: step.color + '33' }}
                >
                  <div className="arch-node-title" style={{ color: step.color }}>
                    {step.title}
                  </div>
                  <div className="arch-node-sub">{step.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model Cards */}
      <div className="section">
        <div className="section-title animate-in delay-3">Model Configurations</div>
        <div className="grid-2">
          {models.map((m, idx) => (
            <div key={m.name} className={`glass-card animate-in delay-${idx + 4}`}>
              {/* Card Header */}
              <div style={{
                padding: 'var(--space-lg)',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}>
                <div>
                  <h3 style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: `var(--${m.color})`,
                    letterSpacing: '-0.01em',
                  }}>
                    {m.name}
                  </h3>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    marginTop: '4px',
                  }}>
                    {m.framework}
                  </div>
                </div>
                <span className={`tag tag-${m.color}`}>{m.status}</span>
              </div>

              {/* Prompt Format */}
              <div style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderBottom: '1px solid var(--glass-border)',
              }}>
                <div style={{
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  marginBottom: '6px',
                }}>
                  Prompt Format
                </div>
                <div style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}>
                  {m.format}
                </div>
              </div>

              {/* Config */}
              <div className="config-block">
                <div style={{
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  marginBottom: 'var(--space-md)',
                }}>
                  LoRA & Training Config
                </div>
                {Object.entries(m.config).map(([key, value]) => (
                  <div key={key} style={{ display: 'flex', gap: '8px' }}>
                    <span className="config-key">{key}:</span>
                    <span className="config-value">
                      {Array.isArray(value) ? `[${value.join(', ')}]` : String(value)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Notebook link */}
              <div style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderTop: '1px solid var(--glass-border)',
                fontSize: '0.72rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-tertiary)',
              }}>
                notebooks/{m.notebook}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Prompt */}
      <div className="section">
        <div className="section-title animate-in delay-6">System Prompt</div>
        <div className="glass-card animate-in delay-7">
          <div className="config-block" style={{ lineHeight: 1.7 }}>
            <span className="config-comment">{'// Used across all fine-tuning variants'}</span>
            <br />
            <br />
            <span style={{ color: 'var(--text-primary)' }}>
              "You are a mental health text classifier. Classify the coping strategy
              mentioned in the text as <span style={{ color: 'var(--teal)' }}>Positive</span>,{' '}
              <span style={{ color: 'var(--rose)' }}>Negative</span>, or both."
            </span>
          </div>
        </div>
      </div>

      {/* Data Scripts */}
      <div className="section">
        <div className="section-title animate-in delay-7">Pipeline Scripts</div>
        <div className="grid-3">
          {[
            {
              name: 'reddit_to_jsonl.py',
              desc: 'Converts annotated Excel → chat-format JSONL for fine-tuning',
              color: 'cyan',
            },
            {
              name: 'split_dataset.py',
              desc: 'Creates reproducible 70/30 train/test split with seed=42',
              color: 'teal',
            },
            {
              name: 'generate_report.py',
              desc: 'Generates branded PDF classification report from results',
              color: 'violet',
            },
          ].map((s, i) => (
            <div key={s.name} className={`glass-card animate-in delay-${i + 7}`} style={{ padding: 'var(--space-lg)' }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: `var(--${s.color})`,
                fontWeight: 500,
                marginBottom: 'var(--space-sm)',
              }}>
                {s.name}
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
              }}>
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
