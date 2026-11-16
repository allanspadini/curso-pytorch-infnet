import React from 'react';
import MathView from '../MathView';

export default function ImageNetNormIllustration() {
  const stats = [
    { ch: 'Canal R (Vermelho)', mu: '0.485', sigma: '0.229', color: '#DC2626', bg: '#FEF2F2', border: '#FECACA' },
    { ch: 'Canal G (Verde)', mu: '0.456', sigma: '0.224', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
    { ch: 'Canal B (Azul)', mu: '0.406', sigma: '0.225', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Padronização RGB</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Centralizando Cada Canal em Zero com as Estatísticas do ImageNet
          </h3>
        </div>
      </div>

      {/* Formula Box */}
      <div style={{
        background: '#EFF6FF',
        border: '1.5px solid #BFDBFE',
        borderRadius: '10px',
        padding: '10px 16px',
        marginBottom: '14px',
        textAlign: 'center'
      }}>
        <MathView math={'x_{\\text{norm}} = \\frac{x - \\mu}{\\sigma}'} block />
      </div>

      {/* Visual Before -> After */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1.3fr', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
        <div style={{ background: '#FFF7ED', border: '2px solid #FB923C', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#EA580C', marginBottom: '6px' }}>ANTES (ToTensor)</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 800, color: '#0A345D' }}>
            x ∈ [0.0, 1.0]
          </div>
          <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '6px' }}>
            Valores todos positivos; gradientes oscilam mais.
          </div>
        </div>

        <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0A345D' }}>→</div>

        <div style={{ background: '#F0FDF4', border: '2px solid #16A34A', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#15803D', marginBottom: '6px' }}>DEPOIS (Normalize)</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 800, color: '#0A345D' }}>
            Média ≈ 0.0  |  Desvio ≈ 1.0
          </div>
          <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '6px' }}>
            Ativações simétricas e convergência mais rápida e estável.
          </div>
        </div>
      </div>

      {/* 3 Channel Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {stats.map((s) => (
          <div key={s.ch} style={{
            background: s.bg,
            border: `2px solid ${s.border}`,
            borderRadius: '12px',
            padding: '12px 14px',
            textAlign: 'center'
          }}>
            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: s.color, marginBottom: '6px' }}>{s.ch}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700, color: '#0A345D' }}>
              μ = {s.mu} &nbsp;|&nbsp; σ = {s.sigma}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
