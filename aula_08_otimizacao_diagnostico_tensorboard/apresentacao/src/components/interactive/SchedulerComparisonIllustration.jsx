import React from 'react';

export default function SchedulerComparisonIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">LR Scheduling no PyTorch</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            StepLR (Programado por Relógio) vs. ReduceLROnPlateau (Reativo à Validação)
          </h3>
        </div>
        <span className="badge-tag badge-green">Refinamento no Mínimo</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        {/* Left Card: StepLR */}
        <rect x="16" y="14" width="452" height="364" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
        <rect x="34" y="28" width="180" height="24" rx="12" fill="#BAE6FD" />
        <text x="124" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
          STEPLR (DECAIMENTO FIXO)
        </text>
        <text x="242" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0A345D">
          Reduz no relógio a cada step_size épocas
        </text>

        {/* StepLR Plot Box */}
        <rect x="38" y="88" width="408" height="175" rx="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
        <line x1="72" y1="238" x2="424" y2="238" stroke="#64748B" strokeWidth="1.5" />
        <line x1="72" y1="238" x2="72" y2="106" stroke="#64748B" strokeWidth="1.5" />

        {/* Step curve */}
        <polyline
          fill="none"
          stroke="#0284C7"
          strokeWidth="3.5"
          points="72,124 185,124 185,172 300,172 300,206 420,206"
        />
        <line x1="185" y1="108" x2="185" y2="238" stroke="#94A3B8" strokeDasharray="4 4" />
        <line x1="300" y1="108" x2="300" y2="238" stroke="#94A3B8" strokeDasharray="4 4" />
        <text x="185" y="253" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Época 10</text>
        <text x="300" y="253" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Época 20</text>
        <text x="64" y="128" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0369A1">η₀</text>
        <text x="64" y="176" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0369A1">0.5η₀</text>
        <text x="64" y="210" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0369A1">0.25η₀</text>

        <rect x="38" y="276" width="408" height="86" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="54" y="300" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">
          StepLR(optimizer, step_size=10, gamma=0.5)
        </text>
        <text x="54" y="324" fontSize="10.5" fill="#334155">• Chamado com scheduler.step() após cada época.</text>
        <text x="54" y="344" fontSize="10.5" fill="#334155">• Simples e previsível, mas cego à perda real.</text>

        {/* Right Card: ReduceLROnPlateau */}
        <rect x="492" y="14" width="452" height="364" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.2" />
        <rect x="510" y="28" width="235" height="24" rx="12" fill="#DCFCE7" />
        <text x="627" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          REDUCELRONPLATEAU (FEEDBACK)
        </text>
        <text x="718" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0A345D">
          Reage somente quando val_loss estagna
        </text>

        {/* Plateau Plot Box */}
        <rect x="514" y="88" width="408" height="175" rx="8" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
        <line x1="548" y1="238" x2="900" y2="238" stroke="#64748B" strokeWidth="1.5" />
        <line x1="548" y1="238" x2="548" y2="106" stroke="#64748B" strokeWidth="1.5" />

        {/* val_loss curve with plateau & drop */}
        <path
          d="M 550 120 Q 595 158, 650 162 L 735 162 Q 775 198, 895 212"
          fill="none"
          stroke="#D84315"
          strokeWidth="3"
        />
        {/* LR overlay curve */}
        <polyline
          fill="none"
          stroke="#16A34A"
          strokeWidth="2.8"
          strokeDasharray="6 3"
          points="550,132 735,132 735,192 895,192"
        />
        <rect x="650" y="145" width="85" height="26" rx="4" fill="#FFF7ED" stroke="#F97316" strokeWidth="1" />
        <text x="692" y="162" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C2410C">Platô (patience)</text>

        <circle cx="735" cy="192" r="5" fill="#16A34A" />
        <rect x="748" y="138" width="154" height="22" rx="6" fill="#DCFCE7" stroke="#86EFAC" />
        <text x="825" y="153" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">LR cai ÷2 → Loss destrava!</text>
        <text x="615" y="253" fontSize="9.5" fontWeight="700" fill="#D84315">━━ val_loss</text>
        <text x="770" y="253" fontSize="9.5" fontWeight="700" fill="#16A34A">┈ Taxa η(t)</text>

        <rect x="514" y="276" width="408" height="86" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="530" y="300" fontSize="10.2" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">
          ReduceLROnPlateau(opt, mode="min", patience=2)
        </text>
        <text x="530" y="324" fontSize="10.5" fill="#334155">• Chamado com scheduler.step(val_loss).</text>
        <text x="530" y="344" fontSize="10.5" fill="#15803D" fontWeight="700">• Ideal para regressão real: só desacelera quando precisa!</text>
      </svg>

      <div className="visual-caption">
        No notebook da Aula 08, o <code style={{ fontFamily: 'var(--font-mono)' }}>ReduceLROnPlateau</code> reduz o passo automaticamente quando o MAE de validação estaciona.
      </div>
    </div>
  );
}
