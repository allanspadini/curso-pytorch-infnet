import React from 'react';
import MathView from '../MathView';

export default function TemporalWeightSharingIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-green">Viés Indutivo Temporal</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            As Mesmas Matrizes (W_ih, W_hh) Reutilizadas em Todo Instante t
          </h3>
        </div>
        <span className="badge-tag badge-cyan">Invariância a Deslocamentos</span>
      </div>

      <svg viewBox="0 0 980 385" style={{ width: '100%', height: 'auto', maxHeight: '415px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="wsArrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="wsArrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
        </defs>

        {/* TOP ANALOGY STRIP: CNN SPATIAL vs RNN TEMPORAL */}
        <rect x="14" y="12" width="460" height="172" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
        <text x="244" y="36" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1D4ED8">
          Analogia Espacial: CNN (nn.Conv2d)
        </text>
        {/* 2D Grid with sliding kernel */}
        <g transform="translate(52, 54)">
          <rect x="0" y="0" width="108" height="96" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          {[24, 48, 72].map((y) => <line key={y} x1="0" y1={y} x2="108" y2={y} stroke="#E2E8F0" />)}
          {[27, 54, 81].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="96" stroke="#E2E8F0" />)}
          <rect x="27" y="24" width="54" height="48" fill="#BAE6FD" fillOpacity="0.65" stroke="#0284C7" strokeWidth="2.2" />
          <text x="54" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">Kernel K</text>
        </g>
        <text x="190" y="84" fontSize="11" fontWeight="700" fill="#0A345D">• Mesmo filtro K varre (x, y)</text>
        <text x="190" y="108" fontSize="11" fontWeight="700" fill="#0A345D">• Detecta borda em qualquer canto</text>
        <text x="190" y="132" fontSize="11" fontWeight="700" fill="#0369A1">• Parâmetros não dependem de H×W</text>

        {/* RIGHT ANALOGY: RNN TEMPORAL */}
        <rect x="506" y="12" width="460" height="172" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="736" y="36" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#15803D">
          Equivalente Temporal: RNN (nn.RNN)
        </text>
        {[0, 1, 2].map((i) => {
          const cx = 544 + i * 74;
          return (
            <g key={i}>
              <rect x={cx} y="70" width="52" height="48" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
              <text x={cx + 26} y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#14532D">W_hh</text>
              <text x={cx + 26} y="107" textAnchor="middle" fontSize="8.5" fill="#166534">t={i + 1}</text>
              {i < 2 && <line x1={cx + 52} y1="94" x2={cx + 70} y2="94" stroke="#16A34A" strokeWidth="2" markerEnd="url(#wsArrGrn)" />}
            </g>
          );
        })}
        <text x="772" y="82" fontSize="10.5" fontWeight="700" fill="#0A345D">• Mesma regra de transição</text>
        <text x="772" y="104" fontSize="10.5" fontWeight="700" fill="#0A345D">• Detecta pico em qualquer dia</text>
        <text x="772" y="126" fontSize="10.5" fontWeight="700" fill="#15803D">• Aceita qualquer tamanho L!</text>

        {/* BOTTOM FULL-WIDTH COMPARISON: PARAMETER ECONOMY */}
        <rect x="14" y="200" width="952" height="172" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <text x="490" y="226" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0A345D">
          Economia Concreta de Parâmetros (Ex: F = 1 atributo, H = 32 neurônios ocultos)
        </text>

        {/* Case A: L = 12 steps vs L = 365 steps in MLP */}
        <rect x="36" y="244" width="436" height="110" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.6" />
        <text x="254" y="268" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C2410C">
          MLP Achatada: Cresce Linearmente com L
        </text>
        <text x="254" y="294" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#334155">
          Janela L = 12   ➔ Linear(12, 32)   =    416 pesos
        </text>
        <text x="254" y="316" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#9A3412" fontWeight="700">
          Janela L = 1000 ➔ Linear(1000, 32) = 32.032 pesos!
        </text>
        <text x="254" y="340" textAnchor="middle" fontSize="10" fill="#7C2D12">
          E um modelo treinado em L=12 falha com erro de dimensão em L=24
        </text>

        {/* Case B: L = 12 steps vs L = 1000 steps in Vanilla RNN */}
        <rect x="508" y="244" width="436" height="110" rx="10" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2" />
        <text x="726" y="268" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803D">
          Vanilla RNN: Número de Pesos 100% Constante!
        </text>
        <text x="726" y="294" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#0A345D" fontWeight="700">
          Janela L = 12   ➔ nn.RNN(1, 32) = 1.120 pesos
        </text>
        <text x="726" y="316" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#15803D" fontWeight="800">
          Janela L = 1000 ➔ nn.RNN(1, 32) = 1.120 pesos!
        </text>
        <text x="726" y="340" textAnchor="middle" fontSize="10" fill="#166534">
          Conta exata: W_ih(1×32) + W_hh(32×32) + b_ih(32) + b_hh(32) = 1.120
        </text>
      </svg>

      <div className="visual-caption">
        Como <code style={{ fontFamily: 'var(--font-mono)' }}>W_ih</code> e <code style={{ fontFamily: 'var(--font-mono)' }}>W_hh</code> são fixos ao longo do tempo, a rede aprende a <strong>lei dinâmica da série</strong> em vez de decorar datas específicas.
      </div>
    </div>
  );
}
