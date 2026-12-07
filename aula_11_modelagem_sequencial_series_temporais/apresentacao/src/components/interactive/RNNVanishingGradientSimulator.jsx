import React, { useState } from 'react';
import { AlertTriangle, Zap, ShieldCheck, Layers } from 'lucide-react';
import MathView from '../MathView';

export default function RNNVanishingGradientSimulator() {
  const [seqLength, setSeqLength] = useState(16);
  const [wRecurrent, setWRecurrent] = useState(0.85);
  const [tanhFactor, setTanhFactor] = useState(0.65);
  const [useClipping, setUseClipping] = useState(false);
  const clipThreshold = 1.0;

  const effectiveBase = wRecurrent * tanhFactor;

  const timesteps = [];
  let maxGrad = 1.0;
  for (let t = seqLength; t >= 1; t--) {
    const stepsBack = seqLength - t;
    let grad = Math.pow(effectiveBase, stepsBack);
    if (useClipping && grad > clipThreshold) {
      grad = clipThreshold;
    }
    if (grad > maxGrad) maxGrad = grad;
    timesteps.push({
      step: t,
      stepsBack,
      grad,
      isInitial: t === seqLength,
      isStart: t === 1,
    });
  }

  const sortedTimesteps = [...timesteps].sort((a, b) => a.step - b.step);
  const earliestGrad = sortedTimesteps[0].grad;

  let statusType = 'stable';
  if (effectiveBase > 1.05 && !useClipping) {
    statusType = 'exploding';
  } else if (effectiveBase < 0.9) {
    statusType = 'vanishing';
  }

  return (
    <div className="sim-container">
      {/* Controls Panel */}
      <div className="sim-controls-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
          <Layers size={18} color="#0A345D" />
          <h3 style={{ fontSize: '0.92rem', color: '#0A345D', margin: 0 }}>Simulador BPTT</h3>
        </div>

        <div className="control-group">
          <label>
            <span>Passos Temporais (<MathView math="T" />):</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{seqLength}</span>
          </label>
          <input
            type="range"
            min="4"
            max="24"
            step="1"
            value={seqLength}
            onChange={(e) => setSeqLength(parseInt(e.target.value, 10))}
          />
        </div>

        <div className="control-group">
          <label>
            <span>Norma Recorrente (<MathView math="\|W_{hh}\|" />):</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{wRecurrent.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.30"
            max="1.75"
            step="0.05"
            value={wRecurrent}
            onChange={(e) => setWRecurrent(parseFloat(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label>
            <span>Derivada Média (<MathView math="1 - h_t^2" />):</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{tanhFactor.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.20"
            max="1.00"
            step="0.05"
            value={tanhFactor}
            onChange={(e) => setTanhFactor(parseFloat(e.target.value))}
          />
        </div>

        <div style={{ background: '#FFFFFF', padding: '9px 10px', borderRadius: '8px', border: '1px solid #CBD5E1' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.76rem', fontWeight: 700, color: '#0A345D', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={useClipping}
              onChange={(e) => setUseClipping(e.target.checked)}
              style={{ accentColor: '#16A34A' }}
            />
            <span>clip_grad_norm_(max=1.0)</span>
          </label>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: 'auto' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Regimes Rápidos:</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <button
              className="btn-interactive"
              style={{ fontSize: '0.72rem', justifyContent: 'center' }}
              onClick={() => { setSeqLength(18); setWRecurrent(0.80); setTanhFactor(0.65); setUseClipping(false); }}
            >
              Vanishing
            </button>
            <button
              className="btn-interactive"
              style={{ fontSize: '0.72rem', justifyContent: 'center' }}
              onClick={() => { setSeqLength(15); setWRecurrent(1.55); setTanhFactor(0.90); setUseClipping(false); }}
            >
              Exploding
            </button>
          </div>
        </div>
      </div>

      {/* Display Panel */}
      <div className="sim-display-panel">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <div className="metric-val-box">
            <div className="metric-label">Fator por Passo (<MathView math="\gamma" />)</div>
            <div className="metric-num" style={{ color: effectiveBase < 0.9 ? '#D84315' : effectiveBase > 1.05 ? '#C2410C' : '#15803D' }}>
              {effectiveBase.toFixed(3)}
            </div>
          </div>
          <div className="metric-val-box">
            <div className="metric-label">Gradiente em t = 1</div>
            <div className="metric-num" style={{ color: earliestGrad < 0.01 ? '#D84315' : '#0A345D' }}>
              {earliestGrad < 0.0001 ? earliestGrad.toExponential(2) : earliestGrad.toFixed(4)}
            </div>
          </div>
          <div className="metric-val-box">
            <div className="metric-label">Sinal Preservado</div>
            <div className="metric-num" style={{ color: earliestGrad * 100 < 1 ? '#D84315' : '#15803D' }}>
              {Math.min(100, Math.max(0, earliestGrad * 100)).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Concise 1-line Status Strip */}
        {statusType === 'vanishing' && (
          <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', padding: '7px 12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#991B1B', fontWeight: 700 }}>
            <AlertTriangle size={16} color="#DC2626" />
            <span>Vanishing Gradient (γ &lt; 1): sinal em t=1 caiu para {(earliestGrad * 100).toFixed(2)}% — memória longa perdida!</span>
          </div>
        )}
        {statusType === 'exploding' && (
          <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '8px', padding: '7px 12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#9A3412', fontWeight: 700 }}>
            <Zap size={16} color="#EA580C" />
            <span>Exploding Gradient (γ &gt; 1): pico atingiu {maxGrad.toFixed(1)}× — risco imediato de NaN sem Clipping!</span>
          </div>
        )}
        {statusType === 'stable' && (
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', padding: '7px 12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#15803D', fontWeight: 700 }}>
            <ShieldCheck size={16} color="#16A34A" />
            <span>Magnitude Controlada: gradiente propaga-se de t={seqLength} até t=1 sem divergir.</span>
          </div>
        )}

        {/* Bar Chart */}
        <div style={{ flex: 1, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0A345D' }}>
              Norma Relativa <MathView math="\|\partial \mathcal{L}_T / \partial h_t\|" /> ao Longo da Sequência
            </span>
            <span className="badge-tag badge-cyan" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
              Fluxo Reverso: Direita (t=T) ➔ Esquerda (t=1)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '165px', padding: '8px 4px 0 4px', borderBottom: '2px solid #CBD5E1' }}>
            {sortedTimesteps.map((item) => {
              const heightPercent = Math.min(100, Math.max(4, (item.grad / Math.max(1, maxGrad)) * 100));
              const isDead = item.grad < 0.03;
              return (
                <div key={item.step} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '28px',
                      height: `${heightPercent}%`,
                      background: item.isInitial
                        ? '#0A345D'
                        : isDead
                          ? '#EF4444'
                          : item.grad > 1.15
                            ? '#EA580C'
                            : '#0284C7',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.2s ease',
                    }}
                    title={`t=${item.step}: ${item.grad.toFixed(4)}`}
                  />
                  <span style={{ fontSize: '0.64rem', color: item.isStart || item.isInitial ? '#0A345D' : '#64748B', fontWeight: item.isStart || item.isInitial ? 800 : 500, marginTop: '4px' }}>
                    {item.step}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#475569', paddingTop: '4px' }}>
            <span>◀ Passado Distante (<MathView math="h_1" />)</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0369A1' }}>
              grad(t) ≈ (‖W_hh‖ · tanh&apos;)^(T - t)
            </span>
            <span>Origem da Perda (<MathView math="\mathcal{L}_T" />) ▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}
