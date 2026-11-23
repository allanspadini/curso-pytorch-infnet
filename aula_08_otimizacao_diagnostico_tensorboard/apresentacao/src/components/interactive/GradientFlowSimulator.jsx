import React, { useState } from 'react';
import MathView from '../MathView';

export default function GradientFlowSimulator() {
  const [initStrategy, setInitStrategy] = useState('kaiming');
  const [depth] = useState(8);

  const getGradientNorms = () => {
    const norms = [];
    for (let l = depth; l >= 1; l--) {
      if (initStrategy === 'zeros') {
        norms.unshift(0.0);
      } else if (initStrategy === 'exploding') {
        norms.unshift(Math.min(18.5, Math.pow(1.48, depth - l + 1)));
      } else if (initStrategy === 'vanishing') {
        norms.unshift(Math.max(0.002, Math.pow(0.45, depth - l + 1)));
      } else if (initStrategy === 'xavier') {
        norms.unshift(1.0 + Math.sin(l) * 0.12);
      } else {
        norms.unshift(1.04 + Math.cos(l) * 0.08);
      }
    }
    return norms;
  };

  const gradientNorms = getGradientNorms();
  const maxScale = initStrategy === 'exploding' ? 18.5 : 2.0;

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Backpropagation Camada a Camada</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.12rem' }}>
            Fluxo da Magnitude do Gradiente da Saída até a Entrada
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'kaiming', label: 'Kaiming (ReLU)', border: '#16A34A', bg: '#DCFCE7', text: '#15803D' },
            { id: 'xavier', label: 'Xavier (Tanh)', border: '#0284C7', bg: '#E0F2FE', text: '#0369A1' },
            { id: 'vanishing', label: 'Vanishing (< 1)', border: '#7E22CE', bg: '#F3E8FF', text: '#6B21A8' },
            { id: 'exploding', label: 'Exploding (> 1)', border: '#D84315', bg: '#FFEDD5', text: '#C2410C' },
            { id: 'zeros', label: 'Pesos Zerados', border: '#64748B', bg: '#F1F5F9', text: '#334155' }
          ].map((item) => {
            const active = initStrategy === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setInitStrategy(item.id)}
                style={{
                  background: active ? item.bg : '#FFFFFF',
                  color: active ? item.text : '#475569',
                  border: `1.5px solid ${active ? item.border : '#CBD5E1'}`,
                  borderRadius: '6px',
                  padding: '5px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Área Gráfica 100% Clara */}
      <div style={{
        flex: 1,
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderRadius: '10px',
        padding: '14px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
          <span>Camada 1 (Entrada RGB)</span>
          <span style={{ color: '#0284C7' }}>← Direção do Backpropagation (Regra da Cadeia)</span>
          <span>Camada {depth} (Cabeça Linear)</span>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', height: '240px', padding: '16px 8px 6px 8px', background: '#FFFFFF', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
          {gradientNorms.map((norm, idx) => {
            const pct = Math.min(100, Math.max(4, (norm / maxScale) * 100));
            const isExploding = norm > 3.0;
            const isVanishing = norm < 0.08;
            const barColor = isExploding ? '#D84315' : (isVanishing ? '#94A3B8' : (initStrategy === 'kaiming' ? '#16A34A' : '#0284C7'));

            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: barColor, marginBottom: '4px' }}>
                  {norm > 15 ? '18.5!' : norm.toFixed(2)}
                </div>
                <div style={{
                  width: '72%',
                  height: `${pct}%`,
                  background: barColor,
                  borderRadius: '6px 6px 0 0',
                  transition: 'height 0.25s ease'
                }} />
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0A345D', marginTop: '6px' }}>
                  L{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        <div className="visual-caption" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            {initStrategy === 'zeros' && 'Simetria absoluta: todas as derivadas permanecem zeradas e a rede nunca sai do lugar.'}
            {initStrategy === 'exploding' && 'Exploding Gradients: multiplicações > 1 amplificam o gradiente até gerar NaNs sem Gradient Clipping.'}
            {initStrategy === 'vanishing' && 'Vanishing Gradients: multiplicações < 1 apagam o sinal antes de chegar às camadas convolucionais iniciais.'}
            {initStrategy === 'xavier' && 'Xavier Uniform: preserva a variância do gradiente em ativações simétricas como Tanh.'}
            {initStrategy === 'kaiming' && 'Kaiming Normal (He) + BatchNorm2d: mantém o sinal equilibrado da cabeça de regressão até a Conv1.'}
          </div>
          {(initStrategy === 'xavier' || initStrategy === 'kaiming') && (
            <span style={{ fontSize: '0.84rem', color: '#0A345D', whiteSpace: 'nowrap' }}>
              <MathView math={initStrategy === 'xavier' ? '\\text{Var}(W) = \\frac{2}{n_{\\text{in}} + n_{\\text{out}}}' : '\\text{Var}(W) = \\frac{2}{n_{\\text{in}}}'} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
