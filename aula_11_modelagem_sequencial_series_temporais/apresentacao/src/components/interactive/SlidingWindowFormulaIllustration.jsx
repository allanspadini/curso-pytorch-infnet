import React from 'react';
import MathView from '../MathView';

export default function SlidingWindowFormulaIllustration() {
  const values = [112, 118, 132, 129, 121, 135, 148];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'];

  const windows = [
    { row: 1, start: 0, target: 4, label: 'Janela #1' },
    { row: 2, start: 1, target: 5, label: 'Janela #2' },
    { row: 3, start: 2, target: 6, label: 'Janela #3' },
  ];

  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Engenharia Temporal</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Convertendo uma Série Bruta em Pares Supervisionados (X, y)
          </h3>
        </div>
        <span className="badge-tag badge-green">AirPassengers: Lookback w = 12 meses</span>
      </div>

      {/* Formula Highlight Box */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderLeft: '6px solid #0284C7',
        borderRadius: '10px',
        padding: '8px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '16px'
      }}>
        <div style={{ fontSize: '1.12rem', color: '#0A345D' }}>
          <MathView math="X_t = [x_{t-w}, \; x_{t-w+1}, \; \dots, \; x_{t-1}], \qquad y_t = x_t" block />
        </div>
        <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '16px', fontSize: '0.82rem', color: '#334155', lineHeight: 1.4 }}>
          <div><strong style={{ color: '#0369A1' }}>w (Lookback):</strong> passos passados na entrada <code style={{ fontFamily: 'var(--font-mono)' }}>X_t</code></div>
          <div><strong style={{ color: '#15803D' }}>N - w janelas:</strong> geradas a partir de uma série de tamanho <code style={{ fontFamily: 'var(--font-mono)' }}>N</code></div>
        </div>
      </div>

      {/* SVG Sliding Window Matrix Diagram */}
      <svg viewBox="0 0 980 272" style={{ width: '100%', height: 'auto', maxHeight: '295px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="swArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
        </defs>

        {/* Raw Series Top Strip */}
        <text x="20" y="34" fontSize="11.5" fontWeight="800" fill="#0A345D">Série Original:</text>
        {values.map((val, idx) => {
          const x = 140 + idx * 82;
          return (
            <g key={idx}>
              <rect x={x} y="10" width="74" height="40" rx="7" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
              <text x={x + 37} y="26" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">{months[idx]} (t={idx + 1})</text>
              <text x={x + 37} y="42" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0A345D">{val}</text>
            </g>
          );
        })}
        <text x="735" y="35" fontSize="14" fontWeight="800" fill="#64748B">…</text>

        {/* Divider */}
        <line x1="20" y1="62" x2="960" y2="62" stroke="#E2E8F0" strokeWidth="1.5" />

        {/* 3 Sliding Windows (Lookback w = 4 illustrative) */}
        {windows.map((win, rIdx) => {
          const yTop = 76 + rIdx * 62;
          return (
            <g key={win.row}>
              <rect x="18" y={yTop + 6} width="102" height="36" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
              <text x="69" y={yTop + 28} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">{win.label}</text>

              {/* Highlighted Lookback Bracket */}
              <rect
                x={136 + win.start * 82}
                y={yTop}
                width={4 * 82 - 4}
                height="48"
                rx="9"
                fill="#E0F2FE"
                stroke="#0284C7"
                strokeWidth="2"
              />

              {values.map((val, idx) => {
                const x = 140 + idx * 82;
                const inWindow = idx >= win.start && idx < win.start + 4;
                const isTarget = idx === win.target;

                if (!inWindow && !isTarget) {
                  return (
                    <rect key={idx} x={x} y={yTop + 6} width="74" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" opacity="0.55" />
                  );
                }

                if (inWindow) {
                  return (
                    <g key={idx}>
                      <rect x={x} y={yTop + 6} width="74" height="36" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                      <text x={x + 37} y={yTop + 28} textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0369A1">{val}</text>
                    </g>
                  );
                }

                return (
                  <g key={idx}>
                    <rect x={x} y={yTop + 4} width="74" height="40" rx="7" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />
                    <text x={x + 37} y={yTop + 19} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#15803D">Alvo y</text>
                    <text x={x + 37} y={yTop + 36} textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="800" fill="#14532D">{val}</text>
                  </g>
                );
              })}

              {/* Resulting Tensor Pair Summary on Right */}
              <line x1="726" y1={yTop + 24} x2="762" y2={yTop + 24} stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#swArrow)" />
              <rect x="772" y={yTop + 4} width="190" height="40" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="867" y={yTop + 21} textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">
                X[{rIdx}] = [{values.slice(win.start, win.start + 4).join(',')}]
              </text>
              <text x="867" y={yTop + 36} textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill="#15803D">
                y[{rIdx}] = {values[win.target]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="visual-caption">
        A janela avança 1 passo por vez (<code style={{ fontFamily: 'var(--font-mono)' }}>stride = 1</code>): 144 meses no AirPassengers com <code style={{ fontFamily: 'var(--font-mono)' }}>w = 12</code> geram <strong style={{ color: '#15803D' }}>132 pares (X, y)</strong> cronológicos.
      </div>
    </div>
  );
}
