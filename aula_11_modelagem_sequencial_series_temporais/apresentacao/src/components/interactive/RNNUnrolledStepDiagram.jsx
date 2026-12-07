import React, { useState } from 'react';
import MathView from '../MathView';

export default function RNNUnrolledStepDiagram() {
  const [highlightStep, setHighlightStep] = useState(0); // 0 = all highlighted equally, 1..3 = focus step
  const [archMode, setArchMode] = useState('many_to_one'); // 'many_to_one' vs 'many_to_many'

  const wih = 1.2;
  const whh = 0.6;
  const why = 1.1;

  const xs = [0.20, 0.50, 0.85];
  const steps = [];
  let hPrev = 0.0;
  for (let i = 0; i < 3; i++) {
    const z = xs[i] * wih + hPrev * whh;
    const h = Math.tanh(z);
    const y = h * why;
    steps.push({ t: i + 1, x: xs[i], hPrev, z, h, y });
    hPrev = h;
  }

  return (
    <div className="visual-step-container" style={{ gap: '10px' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Unrolling no Tempo</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.05rem' }}>
            Loop Compacto ⟺ Cadeia Horizontal Profunda (t = 1 → 2 → 3)
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            className={`btn-interactive ${archMode === 'many_to_one' ? 'active' : ''}`}
            onClick={() => setArchMode('many_to_one')}
            style={{ fontSize: '0.72rem', padding: '4px 10px' }}
          >
            Many-to-One (Forecasting)
          </button>
          <button
            className={`btn-interactive ${archMode === 'many_to_many' ? 'active' : ''}`}
            onClick={() => setArchMode('many_to_many')}
            style={{ fontSize: '0.72rem', padding: '4px 10px' }}
          >
            Many-to-Many (Por Passo)
          </button>
          <div style={{ width: '1px', height: '18px', background: '#CBD5E1', margin: '0 2px' }} />
          {[0, 1, 2, 3].map((st) => (
            <button
              key={st}
              onClick={() => setHighlightStep(st)}
              className={`btn-interactive ${highlightStep === st ? 'active' : ''}`}
              style={{ fontSize: '0.7rem', padding: '4px 8px' }}
            >
              {st === 0 ? 'Todos' : `t=${st}`}
            </button>
          ))}
        </div>
      </div>

      {/* Main SVG: Folded Loop on Left === Unrolled 3-Step Horizontal Chain on Right */}
      <svg viewBox="0 0 980 330" style={{ width: '100%', height: 'auto', maxHeight: '355px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="unrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="unrPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7E22CE" />
          </marker>
          <marker id="unrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
        </defs>

        {/* LEFT BOX: FOLDED GRAPH */}
        <rect x="14" y="14" width="212" height="302" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="120" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          Visão Dobrada (Loop)
        </text>

        {/* Output top */}
        <rect x="76" y="64" width="88" height="38" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
        <text x="120" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">ŷ_t</text>
        <line x1="120" y1="142" x2="120" y2="106" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#unrGrn)" />

        {/* RNN Cell center */}
        <rect x="66" y="144" width="108" height="62" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.2" />
        <text x="120" y="172" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0A345D">Célula RNN</text>
        <text x="120" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">h_t = tanh(…)</text>

        {/* Self-loop W_hh */}
        <path d="M 174 162 C 216 140, 216 210, 176 190" fill="none" stroke="#7E22CE" strokeWidth="2.4" markerEnd="url(#unrPurp)" />
        <text x="200" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6B21A8">W_hh</text>

        {/* Input bottom */}
        <line x1="120" y1="246" x2="120" y2="210" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#unrBlue)" />
        <rect x="76" y="248" width="88" height="38" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x="120" y="272" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">x_t</text>

        {/* Equivalence Symbol */}
        <text x="254" y="175" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0284C7">⟺</text>

        {/* RIGHT BOX: UNROLLED 3 TIMESTEPS */}
        <rect x="282" y="14" width="684" height="302" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="624" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          Grafo Computacional Desenrolado (3 Camadas Horizontais com Pesos Idênticos)
        </text>

        {/* Initial State h_0 = 0 */}
        <rect x="298" y="154" width="62" height="42" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.6" />
        <text x="329" y="173" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6B21A8">h₀</text>
        <text x="329" y="187" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#7E22CE">0.00</text>
        <line x1="360" y1="175" x2="394" y2="175" stroke="#7E22CE" strokeWidth="2.2" markerEnd="url(#unrPurp)" />

        {steps.map((s, idx) => {
          const cx = 462 + idx * 196;
          const isDimmed = highlightStep !== 0 && highlightStep !== s.t;
          const showOutput = archMode === 'many_to_many' || idx === 2;

          return (
            <g key={s.t} opacity={isDimmed ? 0.42 : 1}>
              {/* Output y_hat_t */}
              {showOutput ? (
                <>
                  <rect x={cx - 52} y="60" width="104" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
                  <text x={cx} y="79" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#14532D">
                    ŷ_{s.t} = {s.y.toFixed(2)}
                  </text>
                  <text x={cx} y="95" textAnchor="middle" fontSize="8.8" fontFamily="Fira Code, monospace" fill="#166534">
                    W_hy · h_{s.t}
                  </text>
                  <line x1={cx} y1="142" x2={cx} y2="108" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#unrGrn)" />
                </>
              ) : (
                <rect x={cx - 46} y="68" width="92" height="30" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeDasharray="4 2" />
              )}
              {!showOutput && (
                <text x={cx} y="87" textAnchor="middle" fontSize="9" fill="#94A3B8">Ignorado (Many-to-One)</text>
              )}

              {/* Hidden Cell h_t */}
              <rect
                x={cx - 64}
                y="144"
                width="128"
                height="62"
                rx="12"
                fill={highlightStep === s.t ? '#DBEAFE' : '#EFF6FF'}
                stroke="#0284C7"
                strokeWidth={highlightStep === s.t ? '2.8' : '2'}
              />
              <text x={cx} y="168" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0A345D">
                Passo t = {s.t}
              </text>
              <text x={cx} y="186" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#6B21A8">
                h_{s.t} = {s.h.toFixed(2)}
              </text>
              <text x={cx} y="200" textAnchor="middle" fontSize="8.5" fill="#0369A1">
                tanh({wih}x + {whh}h_{s.t - 1})
              </text>

              {/* Input x_t */}
              <line x1={cx} y1="246" x2={cx} y2="210" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#unrBlue)" />
              <text x={cx + 24} y="232" fontSize="9" fontWeight="700" fill="#0284C7">W_ih</text>
              <rect x={cx - 48} y="248" width="96" height="40" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
              <text x={cx} y="266" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">
                x_{s.t} = {s.x.toFixed(2)}
              </text>
              <text x={cx} y="281" textAnchor="middle" fontSize="8.5" fill="#0284C7">Entrada {s.t}</text>

              {/* Horizontal State Link to next step */}
              {idx < 2 && (
                <>
                  <line x1={cx + 64} y1="175" x2={cx + 128} y2="175" stroke="#7E22CE" strokeWidth="2.4" markerEnd="url(#unrPurp)" />
                  <text x={cx + 96} y="165" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6B21A8">W_hh</text>
                </>
              )}
            </g>
          );
        })}
      </svg>

      <div className="visual-caption">
        Desenrolar uma sequência de <code style={{ fontFamily: 'var(--font-mono)' }}>L = 50</code> instantes equivale a propagar ativações por uma rede profunda de <strong>50 camadas encadeadas</strong> usando os mesmos pesos!
      </div>
    </div>
  );
}
