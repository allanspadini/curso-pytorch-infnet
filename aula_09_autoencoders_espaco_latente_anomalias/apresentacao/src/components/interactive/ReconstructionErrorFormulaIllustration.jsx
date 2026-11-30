import React from 'react';
import MathView from '../MathView';

export default function ReconstructionErrorFormulaIllustration() {
  const orig = [
    ['0.1', '0.2', '0.1'],
    ['0.2', '0.9', '0.2'],
    ['0.1', '0.2', '0.1']
  ];
  const recon = [
    ['0.1', '0.2', '0.1'],
    ['0.2', '0.2', '0.2'],
    ['0.1', '0.2', '0.1']
  ];
  const sqErr = [
    ['0.00', '0.00', '0.00'],
    ['0.00', '0.49', '0.00'],
    ['0.00', '0.00', '0.00']
  ];

  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Métrica de Decisão</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Do Erro Pixel a Pixel ao Escore Escalar de Anomalia e(x)
          </h3>
        </div>
        <span className="badge-tag badge-orange">reduction=&apos;none&apos; por Amostra</span>
      </div>

      {/* KaTeX Formula Box */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderLeft: '6px solid #0284C7',
        borderRadius: '10px',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '16px'
      }}>
        <div style={{ fontSize: '1.14rem', color: '#0A345D' }}>
          <MathView math="e(x) = \frac{1}{C \cdot H \cdot W} \sum_{c,i,j} \left(x_{c,i,j} - \hat{x}_{c,i,j}\right)^2" block />
        </div>
        <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '16px', fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>
          <div><strong>Regra de Alarme:</strong> <MathView math="e(x) \ge \tau \implies \text{Anomalia}" /></div>
          <div><strong>Em PyTorch:</strong> <code style={{ fontFamily: 'var(--font-mono)', color: '#0369A1', fontWeight: 700 }}>((x - x_hat) ** 2).mean(dim=(1,2,3))</code></div>
        </div>
      </div>

      {/* Matrix Arithmetic SVG */}
      <svg viewBox="0 0 980 265" style={{ width: '100%', height: 'auto', maxHeight: '285px', display: 'block', margin: '0 auto' }}>
        {/* Matrix X */}
        <g transform="translate(36, 30)">
          <text x="72" y="14" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0A345D">Original X</text>
          <rect x="0" y="24" width="144" height="144" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          {orig.map((row, r) =>
            row.map((val, c) => (
              <g key={`o-${r}-${c}`}>
                <rect
                  x={c * 48 + 3}
                  y={r * 48 + 27}
                  width="42"
                  height="42"
                  rx="4"
                  fill={r === 1 && c === 1 ? '#FEE2E2' : '#EFF6FF'}
                  stroke={r === 1 && c === 1 ? '#DC2626' : '#BFDBFE'}
                />
                <text
                  x={c * 48 + 24}
                  y={r * 48 + 53}
                  textAnchor="middle"
                  fontSize="12"
                  fontFamily="Fira Code, monospace"
                  fontWeight="800"
                  fill={r === 1 && c === 1 ? '#B91C1C' : '#0369A1'}
                >
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="72" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">Pixel central anômalo (0.9)</text>
        </g>

        <text x="208" y="114" textAnchor="middle" fontSize="24" fontWeight="800" fill="#475569">−</text>

        {/* Matrix X_hat */}
        <g transform="translate(236, 30)">
          <text x="72" y="14" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803D">Reconstrução X̂</text>
          <rect x="0" y="24" width="144" height="144" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          {recon.map((row, r) =>
            row.map((val, c) => (
              <g key={`rc-${r}-${c}`}>
                <rect
                  x={c * 48 + 3}
                  y={r * 48 + 27}
                  width="42"
                  height="42"
                  rx="4"
                  fill="#F0FDF4"
                  stroke="#BBF7D0"
                />
                <text
                  x={c * 48 + 24}
                  y={r * 48 + 53}
                  textAnchor="middle"
                  fontSize="12"
                  fontFamily="Fira Code, monospace"
                  fontWeight="800"
                  fill="#15803D"
                >
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="72" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">Padrão normal esperado (0.2)</text>
        </g>

        <text x="410" y="114" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0284C7">(·)² ⇒</text>

        {/* Squared Residual Heatmap */}
        <g transform="translate(444, 30)">
          <text x="72" y="14" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C2410C">Mapa (X − X̂)²</text>
          <rect x="0" y="24" width="144" height="144" rx="8" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          {sqErr.map((row, r) =>
            row.map((val, c) => (
              <g key={`se-${r}-${c}`}>
                <rect
                  x={c * 48 + 3}
                  y={r * 48 + 27}
                  width="42"
                  height="42"
                  rx="4"
                  fill={r === 1 && c === 1 ? '#FCA5A5' : '#F8FAFC'}
                  stroke={r === 1 && c === 1 ? '#DC2626' : '#E2E8F0'}
                />
                <text
                  x={c * 48 + 24}
                  y={r * 48 + 53}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="Fira Code, monospace"
                  fontWeight="800"
                  fill={r === 1 && c === 1 ? '#991B1B' : '#64748B'}
                >
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="72" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#C2410C">(0.9 − 0.2)² = 0.49</text>
        </g>

        <text x="618" y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill="#6B21A8">mean ⇒</text>

        {/* Decision Comparator Card */}
        <g transform="translate(652, 26)">
          <rect x="0" y="18" width="296" height="176" rx="12" fill="#FAF5FF" stroke="#A855F7" strokeWidth="2" />
          <text x="148" y="46" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6B21A8">
            Escore Escalar por Imagem
          </text>
          <rect x="22" y="60" width="252" height="42" rx="8" fill="#FFFFFF" stroke="#D8B4FE" strokeWidth="1.5" />
          <text x="148" y="86" textAnchor="middle" fontSize="13" fontFamily="Fira Code, monospace" fontWeight="800" fill="#581C87">
            e(x) = 0.49 / 9 = 0.0544
          </text>

          <rect x="22" y="114" width="118" height="62" rx="8" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.5" />
          <text x="81" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">Se e(x) &lt; τ</text>
          <text x="81" y="158" textAnchor="middle" fontSize="11" fontWeight="800" fill="#166534">✓ Normal</text>

          <rect x="156" y="114" width="118" height="62" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.8" />
          <text x="215" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">Se e(x) ≥ τ</text>
          <text x="215" y="158" textAnchor="middle" fontSize="11" fontWeight="800" fill="#DC2626">🚨 Anomalia</text>
        </g>
      </svg>

      <div className="visual-caption">
        No treino minimizamos a média do batch; na inferência calculamos <code style={{ fontFamily: 'var(--font-mono)' }}>e(x)</code> individualmente para cada imagem!
      </div>
    </div>
  );
}
