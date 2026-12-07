import React from 'react';
import MathView from '../MathView';

export default function BPTTFormulaIllustration() {
  const steps = [
    { lbl: 't = 1', h: 'h₁', x: 110 },
    { lbl: 't = 2', h: 'h₂', x: 300 },
    { lbl: 't = 3', h: 'h₃', x: 490 },
    { lbl: 't = T', h: 'h_T', x: 720 },
  ];

  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Regra da Cadeia no Tempo</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Backpropagation Through Time (BPTT) &amp; Produtório de Jacobianas
          </h3>
        </div>
        <span className="badge-tag badge-purple">loss.backward() Automático</span>
      </div>

      {/* KaTeX BPTT Equation */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderLeft: '6px solid #D84315',
        borderRadius: '10px',
        padding: '8px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '14px'
      }}>
        <div style={{ fontSize: '1.05rem', color: '#0A345D' }}>
          <MathView math="\frac{\partial \mathcal{L}_T}{\partial W_{hh}} = \sum_{k=1}^{T} \frac{\partial \mathcal{L}_T}{\partial h_T} \underbrace{\left( \prod_{j=k+1}^{T} \frac{\partial h_j}{\partial h_{j-1}} \right)}_{\text{Multiplicação repetida no tempo!}} \frac{\partial h_k}{\partial W_{hh}}" block />
        </div>
        <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '14px', fontSize: '0.8rem', color: '#334155', lineHeight: 1.45 }}>
          <div><strong style={{ color: '#C2410C' }}>Termo Jacobiano de cada passo:</strong></div>
          <div style={{ marginTop: '3px' }}>
            <MathView math="\frac{\partial h_j}{\partial h_{j-1}} = W_{hh}^{\top} \cdot \mathrm{diag}\!\left(1 - h_j^2\right)" />
          </div>
        </div>
      </div>

      {/* SVG Forward vs Backward Unrolled Chain */}
      <svg viewBox="0 0 980 262" style={{ width: '100%', height: 'auto', maxHeight: '285px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="bpttFwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="bpttBwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <rect x="14" y="8" width="952" height="246" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

        {/* Legend Top */}
        <text x="40" y="34" fontSize="11" fontWeight="800" fill="#0284C7">──▶ Forward Pass (t = 1 ➔ T): acumula memória</text>
        <text x="510" y="34" fontSize="11" fontWeight="800" fill="#DC2626">◀── Backward Pass / BPTT (T ➔ 1): multiplica Jacobianas</text>

        {/* Nodes h_1, h_2, h_3, ..., h_T */}
        {steps.map((st, idx) => (
          <g key={st.lbl}>
            {/* Hidden node */}
            <rect x={st.x - 46} y="88" width="92" height="56" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.2" />
            <text x={st.x} y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0A345D">{st.h}</text>
            <text x={st.x} y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">{st.lbl}</text>

            {/* Input x_k from bottom */}
            <rect x={st.x - 30} y="190" width="60" height="32" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <text x={st.x} y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">x_{idx === 3 ? 'T' : idx + 1}</text>
            <line x1={st.x} y1="190" x2={st.x} y2="148" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#bpttFwd)" />
          </g>
        ))}

        {/* Forward arrows (Top half of nodes) */}
        <line x1="156" y1="104" x2="250" y2="104" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#bpttFwd)" />
        <text x="203" y="95" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">W_hh</text>

        <line x1="346" y1="104" x2="440" y2="104" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#bpttFwd)" />
        <text x="393" y="95" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">W_hh</text>

        <line x1="536" y1="104" x2="584" y2="104" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="605" y="120" textAnchor="middle" fontSize="15" fontWeight="800" fill="#64748B">⋯</text>
        <line x1="626" y1="104" x2="670" y2="104" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#bpttFwd)" />

        {/* Loss Box at Right */}
        <line x1="766" y1="104" x2="828" y2="104" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#bpttFwd)" />
        <rect x="834" y="76" width="114" height="80" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.2" />
        <text x="891" y="106" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#9A3412">Loss L_T</text>
        <text x="891" y="126" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#C2410C">(ŷ_T - y_T)²</text>
        <text x="891" y="144" textAnchor="middle" fontSize="9" fontWeight="700" fill="#EA580C">Origem do erro</text>

        {/* Backward Gradient Arrows (Red curved / lower path) */}
        <path d="M 832 132 L 770 132" fill="none" stroke="#DC2626" strokeWidth="2.8" markerEnd="url(#bpttBwd)" />
        <text x="801" y="152" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#DC2626">∂L/∂h_T</text>

        <path d="M 672 132 Q 605 168 540 132" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#bpttBwd)" />
        <text x="605" y="172" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B91C1C">× (W_hh^T · tanh&apos;)ᵏ</text>

        <path d="M 442 132 Q 393 162 350 132" fill="none" stroke="#EF4444" strokeWidth="2.2" markerEnd="url(#bpttBwd)" />
        <text x="396" y="168" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#DC2626">× J₃</text>

        <path d="M 252 132 Q 203 162 160 132" fill="none" stroke="#FCA5A5" strokeWidth="2" markerEnd="url(#bpttBwd)" />
        <text x="206" y="168" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#EF4444">× J₂ (Sinal fraco!)</text>
      </svg>

      <div className="visual-caption">
        Como <code style={{ fontFamily: 'var(--font-mono)' }}>W_hh</code> é compartilhado, seu gradiente soma as contribuições de todos os passos <code style={{ fontFamily: 'var(--font-mono)' }}>k = 1 … T</code>, mas os passos iniciais sofrem <code style={{ fontFamily: 'var(--font-mono)' }}>T - k</code> multiplicações seguidas!
      </div>
    </div>
  );
}
