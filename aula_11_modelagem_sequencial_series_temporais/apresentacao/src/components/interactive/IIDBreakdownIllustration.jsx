import React from 'react';
import MathView from '../MathView';

export default function IIDBreakdownIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Seta Causal do Tempo</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Amostras Independentes (I.I.D.) vs. Autocorrelação Temporal
          </h3>
        </div>
        <span className="badge-tag badge-green">Zero Shuffle em Séries</span>
      </div>

      <svg viewBox="0 0 980 385" style={{ width: '100%', height: 'auto', maxHeight: '415px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="iidArrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="iidArrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
          </marker>
          <marker id="iidArrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
        </defs>

        {/* LEFT PANEL: I.I.D. TABULAR / VISION */}
        <rect x="14" y="12" width="460" height="360" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="32" y="28" width="236" height="26" rx="13" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
        <text x="150" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">
          TABULAR &amp; VISÃO (AULAS 01 A 10)
        </text>
        <text x="32" y="78" fontSize="15" fontWeight="800" fill="#0A345D">
          Hipótese I.I.D. Válida: Sem Ordem Física
        </text>

        {/* 4 Independent Sample Cards */}
        {[
          { x: 36, label: 'Amostra #1', sub: 'Foto Gato' },
          { x: 144, label: 'Amostra #2', sub: 'Foto Cão' },
          { x: 252, label: 'Amostra #3', sub: 'Foto Ave' },
          { x: 360, label: 'Amostra #4', sub: 'Foto Gato' },
        ].map((item, idx) => (
          <g key={idx}>
            <rect x={item.x} y="102" width="92" height="86" rx="10" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.8" />
            <circle cx={item.x + 46} cy="134" r="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
            <text x={item.x + 46} y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">x_{idx + 1}</text>
            <text x={item.x + 46} y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0A345D">{item.label}</text>
            <text x={item.x + 46} y="180" textAnchor="middle" fontSize="9" fill="#64748B">{item.sub}</text>
          </g>
        ))}

        {/* Independence sign between samples */}
        <text x="136" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284C7">⊥</text>
        <text x="244" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284C7">⊥</text>
        <text x="352" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284C7">⊥</text>

        {/* Shuffle Valid Box */}
        <rect x="36" y="212" width="416" height="86" rx="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.8" />
        <text x="244" y="238" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">
          ✅ DataLoader(..., shuffle=True) Recomendado
        </text>
        <text x="244" y="260" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#334155">
          P(x_i, x_j) = P(x_i) · P(x_j)  (Independência Total)
        </text>
        <text x="244" y="282" textAnchor="middle" fontSize="10.5" fill="#475569">
          Permutar linhas quebra vieses de coleta sem vazar futuro
        </text>

        {/* Summary Bottom Left */}
        <rect x="36" y="316" width="416" height="36" rx="8" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.4" />
        <text x="244" y="339" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
          Split aleatório 80% / 20% preserva a mesma distribuição
        </text>

        {/* RIGHT PANEL: TIME SERIES */}
        <rect x="506" y="12" width="460" height="360" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
        <rect x="524" y="28" width="256" height="26" rx="13" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
        <text x="652" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          SÉRIES TEMPORAIS (AULAS 11 E 12)
        </text>
        <text x="524" y="78" fontSize="15" fontWeight="800" fill="#0A345D">
          Forte Autocorrelação: Ordem É Informação
        </text>

        {/* Mini Time Series Curve with causal arrows */}
        <rect x="526" y="96" width="420" height="98" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
        <path
          d="M 548 168 L 598 152 L 648 128 L 698 144 L 748 118 L 798 134 L 848 108 L 898 120"
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.8"
        />
        {[
          { cx: 548, cy: 168, lbl: 't-3' },
          { cx: 648, cy: 128, lbl: 't-2' },
          { cx: 748, cy: 118, lbl: 't-1' },
          { cx: 848, cy: 108, lbl: 't' },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="5.5" fill={i === 3 ? '#16A34A' : '#0284C7'} stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={pt.cx} y="185" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">{pt.lbl}</text>
            {i < 3 && (
              <line x1={pt.cx + 16} y1="181" x2={pt.cx + 80} y2="181" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#iidArrCyan)" />
            )}
          </g>
        ))}

        {/* Forbidden Shuffle Leak Warning */}
        <rect x="526" y="206" width="420" height="50" rx="9" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.6" />
        <text x="736" y="227" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#B91C1C">
          ❌ PROIBIDO: shuffle=True no Split (Data Leakage Temporal!)
        </text>
        <text x="736" y="245" textAnchor="middle" fontSize="10" fill="#7F1D1D">
          Treinar com t+1 (amanhã) para prever t (hoje) falsifica as métricas
        </text>

        {/* Chronological Split Bar (Train -> Val -> Test) */}
        <rect x="526" y="268" width="420" height="84" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="736" y="288" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          ✅ Partição Estritamente Cronológica + scaler.fit(Treino)
        </text>

        {/* Timeline blocks */}
        <rect x="542" y="298" width="230" height="28" rx="6" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.6" />
        <text x="657" y="316" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">Treino (Passado: 70%)</text>

        <rect x="778" y="298" width="76" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
        <text x="816" y="316" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">Val (15%)</text>

        <rect x="860" y="298" width="70" height="28" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
        <text x="895" y="316" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">Teste (15%)</text>

        <text x="736" y="343" textAnchor="middle" fontSize="9.8" fontFamily="Fira Code, monospace" fill="#0A345D">
          Corte temporal rígido: Passado ➔ Presente ➔ Futuro
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }} className="visual-caption">
        <span>Dependência Markoviana / Temporal:</span>
        <MathView math="P(x_t \mid x_{t-1}, x_{t-2}, \dots) \neq P(x_t)" />
        <span>• O passado condiciona o futuro!</span>
      </div>
    </div>
  );
}
