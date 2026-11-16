import React from 'react';
import MathView from '../MathView';

export default function SpatialTransitionIllustration() {
  const boxes = [
    { label: 'Entrada', dim: '3×64×64', size: 108, bg: '#E0F2FE', border: '#0284C7' },
    { label: 'Pool 1', dim: '32×32×32', size: 80, bg: '#DCFCE7', border: '#16A34A' },
    { label: 'Pool 2', dim: '64×16×16', size: 58, bg: '#FAF5FF', border: '#9333EA' },
    { label: 'Pool 3', dim: '128×8×8', size: 42, bg: '#FFF7ED', border: '#EA580C' }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Geometria da Rede</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Cálculo Exato da Transição Espacial para nn.Linear
          </h3>
        </div>
      </div>

      {/* Visual Shrinking Flow */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '18px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px'
      }}>
        {boxes.map((b, idx) => (
          <React.Fragment key={b.label}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: `${b.size}px`,
                height: `${b.size}px`,
                background: b.bg,
                border: `2.5px solid ${b.border}`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#0A345D',
                textAlign: 'center',
                padding: '2px'
              }}>
                {b.dim}
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>{b.label}</span>
            </div>
            {idx < boxes.length - 1 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#EA580C' }}>MaxPool(2)</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0A345D' }}>→</div>
              </div>
            )}
          </React.Fragment>
        ))}

        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0A345D' }}>→</div>

        {/* Flatten Vector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '32px',
            height: '112px',
            background: '#FEF2F2',
            border: '2.5px solid #DC2626',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            writingMode: 'vertical-rl',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 800,
            color: '#991B1B'
          }}>
            8.192
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#991B1B' }}>Flatten()</span>
        </div>

        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0A345D' }}>→</div>

        {/* Linear Layer */}
        <div style={{
          background: '#FFFFFF',
          border: '2px solid #0A345D',
          borderRadius: '10px',
          padding: '12px 14px',
          textAlign: 'center'
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 800, color: '#0A345D' }}>
            nn.Linear(8192, 256)
          </div>
          <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '4px' }}>
            128 × 8 × 8 = 8.192
          </div>
        </div>
      </div>

      {/* Formula Box */}
      <div style={{
        marginTop: '14px',
        background: '#EFF6FF',
        border: '1.5px solid #BFDBFE',
        borderRadius: '10px',
        padding: '12px 18px',
        textAlign: 'center'
      }}>
        <MathView math={'\\text{Entrada Densa} = C_{\\text{final}} \\times H_{\\text{final}} \\times W_{\\text{final}} = 128 \\times 8 \\times 8 = 8.192'} block />
      </div>
    </div>
  );
}
