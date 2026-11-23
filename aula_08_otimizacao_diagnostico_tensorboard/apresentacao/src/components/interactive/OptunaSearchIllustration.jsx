import React from 'react';

export default function OptunaSearchIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Sintonia Automatizada</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Otimização Bayesiana com Optuna: Amostrador TPE + MedianPruner
          </h3>
        </div>
        <span className="badge-tag badge-green">Encontra Melhores Hiperparâmetros Mais Rápido</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        {/* Left: Grid Search vs Bayesian TPE */}
        <rect x="16" y="14" width="445" height="225" rx="12" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
        <text x="238" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C2410C">
          1. Grid Search vs. Optuna (TPE Bayesiano)
        </text>

        {/* Grid points */}
        <rect x="34" y="54" width="190" height="168" rx="8" fill="#FFFFFF" stroke="#FDBA74" />
        <text x="129" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9A3412">Grid Search (Cego)</text>
        {[0, 1, 2, 3].map(r =>
          [0, 1, 2, 3].map(c => (
            <circle key={`${r}-${c}`} cx={64 + c * 42} cy={96 + r * 32} r="5.5" fill="#94A3B8" />
          ))
        )}
        <text x="129" y="212" textAnchor="middle" fontSize="9.5" fill="#7C2D12">Gasta tempo em zonas ruins</text>

        {/* Bayesian points */}
        <rect x="242" y="54" width="202" height="168" rx="8" fill="#FFFFFF" stroke="#86EFAC" />
        <text x="343" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Optuna TPE (Inteligente)</text>
        <ellipse cx="368" cy="145" rx="52" ry="42" fill="rgba(22,163,74,0.12)" stroke="#16A34A" strokeDasharray="4 3" />
        <circle cx="282" cy="105" r="5" fill="#94A3B8" />
        <circle cx="295" cy="176" r="5" fill="#94A3B8" />
        <circle cx="348" cy="132" r="6" fill="#0284C7" />
        <circle cx="372" cy="148" r="6.5" fill="#16A34A" />
        <circle cx="386" cy="138" r="7" fill="#15803D" />
        <circle cx="362" cy="158" r="6" fill="#16A34A" />
        <text x="343" y="212" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">Concentra testes perto do ótimo</text>

        {/* Right: MedianPruner */}
        <rect x="480" y="14" width="464" height="225" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
        <text x="712" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">
          2. Pruning Antecipado (MedianPruner)
        </text>
        <rect x="500" y="54" width="424" height="168" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
        <line x1="534" y1="196" x2="900" y2="196" stroke="#64748B" strokeWidth="1.5" />
        <line x1="534" y1="196" x2="534" y2="74" stroke="#64748B" strokeWidth="1.5" />

        {/* Good trial */}
        <polyline fill="none" stroke="#16A34A" strokeWidth="3" points="538,94 615,126 700,148 790,164 885,174" />
        <text x="768" y="152" fontSize="9.6" fontWeight="800" fill="#15803D">Trial Promissor (Completa)</text>

        {/* Pruned bad trial */}
        <polyline fill="none" stroke="#D84315" strokeWidth="2.8" strokeDasharray="5 3" points="538,88 615,98 700,96" />
        <circle cx="700" cy="96" r="6" fill="#D84315" />
        <text x="714" y="92" fontSize="10" fontWeight="800" fill="#D84315">✂️ Podado na Época 2!</text>

        <text x="712" y="212" textAnchor="middle" fontSize="9.5" fill="#0369A1" fontWeight="600">
          trial.report(val_mae, epoch) → if trial.should_prune(): raise TrialPruned()
        </text>

        {/* Bottom: Search Space of AgeCNN */}
        <rect x="16" y="252" width="928" height="126" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <text x="36" y="278" fontSize="12" fontWeight="800" fill="#0A345D">
          Espaço de Busca na AgeCNN (Aula 08) → Melhor Trial logado via add_hparams():
        </text>

        {[
          { k: 'lr', v: '[3e-4, 5e-3] (log)', c: '#0284C7', bg: '#E0F2FE' },
          { k: 'weight_decay', v: '[1e-5, 1e-2] (log)', c: '#15803D', bg: '#DCFCE7' },
          { k: 'dropout_rate', v: '[0.10, 0.40]', c: '#7E22CE', bg: '#F3E8FF' },
          { k: 'base_channels', v: '{8, 12, 16}', c: '#C2410C', bg: '#FFEDD5' },
          { k: 'max_norm', v: '{0.5, 1.0, 2.0, 5.0}', c: '#0A345D', bg: '#E2E8F0' }
        ].map((item, idx) => (
          <g key={item.k} transform={`translate(${34 + idx * 180}, 294)`}>
            <rect width="168" height="66" rx="8" fill={item.bg} stroke={item.c} strokeWidth="1.5" />
            <text x="84" y="26" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill={item.c}>
              {item.k}
            </text>
            <text x="84" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E293B">
              {item.v}
            </text>
          </g>
        ))}
      </svg>

      <div className="visual-caption">
        Com TPE, poda automática e <code style={{ fontFamily: 'var(--font-mono)' }}>add_hparams</code> no TensorBoard, o Optuna encontra ótimos hiperparâmetros em minutos.
      </div>
    </div>
  );
}
