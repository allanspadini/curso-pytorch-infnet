import React, { useState } from 'react';
import { Activity } from 'lucide-react';

// Standard normal PDF & approximate CDF (Abramowitz-Stegun) for exact Case Study 2 numbers!
function gaussPdf(x, mean, std) {
  const z = (x - mean) / std;
  return Math.exp(-0.5 * z * z) / (std * Math.sqrt(2 * Math.PI));
}

function normCdf(x, mean, std) {
  const z = (x - mean) / std;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

export default function AnomalyThresholdSimulator() {
  // Exact Case Study 2 parameters:
  // Normal (500): mean = 0.0261, std = 0.0038
  // Parasitized (500): mean = 0.0308, std = 0.0049
  // Naive train threshold: 0.0243 + 2 * 0.0041 = 0.0325
  const [threshold, setThreshold] = useState(0.0265);

  const minX = 0.014;
  const maxX = 0.046;
  const plotLeft = 55;
  const plotRight = 895;
  const plotTop = 26;
  const plotBottom = 188;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;

  const toSvgX = (val) => plotLeft + ((val - minX) / (maxX - minX)) * plotWidth;
  const maxPdf = gaussPdf(0.0261, 0.0261, 0.0038) * 1.08;
  const toSvgY = (pdf) => plotBottom - (pdf / maxPdf) * plotHeight;

  const buildCurvePath = (mean, std, fromVal, toVal, closed = false) => {
    const steps = 70;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const xv = fromVal + ((toVal - fromVal) * i) / steps;
      pts.push(`${toSvgX(xv).toFixed(1)},${toSvgY(gaussPdf(xv, mean, std)).toFixed(1)}`);
    }
    if (closed) {
      return `M ${toSvgX(fromVal).toFixed(1)},${plotBottom} L ${pts.join(' L ')} L ${toSvgX(toVal).toFixed(1)},${plotBottom} Z`;
    }
    return `M ${pts.join(' L ')}`;
  };

  // Metrics on 500 Normal + 500 Parasitized
  const tnRate = normCdf(threshold, 0.0261, 0.0038);
  const fp = Math.round(500 * (1 - tnRate));
  const fnRate = normCdf(threshold, 0.0308, 0.0049);
  const fn = Math.round(500 * fnRate);
  const tp = 500 - fn;

  const precisionVal = tp + fp > 0 ? tp / (tp + fp) : 1;
  const recallVal = tp / 500;
  const f1Val = precisionVal + recallVal > 0 ? (2 * precisionVal * recallVal) / (precisionVal + recallVal) : 0;

  const threshX = toSvgX(threshold);
  const naiveX = toSvgX(0.0325);

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={19} color="#0284C7" />
          <h3 style={{ color: '#0A345D', fontSize: '1.04rem', fontWeight: 700, margin: 0 }}>
            Simulador Estudo de Caso 2: Distribuição de Erros MSE &amp; Escolha de τ
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className={`btn-interactive ${Math.abs(threshold - 0.0325) < 0.0003 ? 'active' : ''}`}
            onClick={() => setThreshold(0.0325)}
          >
            Ingênuo μ+2σ (τ = 0.0325)
          </button>
          <button
            className={`btn-interactive ${Math.abs(threshold - 0.0265) < 0.0003 ? 'active' : ''}`}
            onClick={() => setThreshold(0.0265)}
          >
            Triagem Clínica (τ = 0.0265)
          </button>
          <button
            className={`btn-interactive ${Math.abs(threshold - 0.0230) < 0.0003 ? 'active' : ''}`}
            onClick={() => setThreshold(0.0230)}
          >
            Recall ≥ 95% (τ = 0.0230)
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '10px' }}>
        {/* Slider Bar */}
        <div style={{ background: '#F8FAFC', padding: '8px 16px', borderRadius: '8px', border: '1px solid #CBD5E1', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0A345D', whiteSpace: 'nowrap' }}>
            Limiar τ = <strong style={{ fontFamily: 'var(--font-mono)', color: '#0284C7', fontSize: '1rem' }}>{threshold.toFixed(4)}</strong>
          </span>
          <input
            type="range"
            min="0.0180"
            max="0.0380"
            step="0.0005"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: '#0284C7', cursor: 'pointer' }}
          />
          <span style={{ fontSize: '0.76rem', color: '#475569', fontWeight: 600, whiteSpace: 'nowrap' }}>
            500 Normais (μ=0.0261) | 500 Parasitadas (μ=0.0308)
          </span>
        </div>

        {/* Light-Theme Overlapping Density SVG */}
        <svg viewBox="0 0 940 220" style={{ width: '100%', height: 'auto', maxHeight: '240px', background: '#FFFFFF', borderRadius: '10px', border: '1.5px solid #CBD5E1' }}>
          {/* Grid */}
          {[60, 105, 150].map((gy) => (
            <line key={gy} x1={plotLeft} y1={gy} x2={plotRight} y2={gy} stroke="#F1F5F9" strokeWidth="1.2" />
          ))}

          {/* Shaded False Negatives (Parasitized < threshold) */}
          <path d={buildCurvePath(0.0308, 0.0049, minX, threshold, true)} fill="#FECACA" opacity="0.7" />
          {/* Shaded True Positives (Parasitized >= threshold) */}
          <path d={buildCurvePath(0.0308, 0.0049, threshold, maxX, true)} fill="#DCFCE7" opacity="0.55" />
          {/* Normal Curve Fill */}
          <path d={buildCurvePath(0.0261, 0.0038, minX, maxX, true)} fill="#BAE6FD" opacity="0.4" />

          {/* Curves Outlines */}
          <path d={buildCurvePath(0.0261, 0.0038, minX, maxX, false)} fill="none" stroke="#0284C7" strokeWidth="2.8" />
          <path d={buildCurvePath(0.0308, 0.0049, minX, maxX, false)} fill="none" stroke="#DC2626" strokeWidth="2.8" />

          {/* Reference Naive Line mu + 2sigma */}
          <line x1={naiveX} y1={plotTop} x2={naiveX} y2={plotBottom} stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x={naiveX + 5} y={plotTop + 12} fontSize="9.5" fontWeight="700" fill="#64748B">μ+2σ (0.0325)</text>

          {/* Active Threshold Line */}
          <line x1={threshX} y1={plotTop - 6} x2={threshX} y2={plotBottom} stroke="#6B21A8" strokeWidth="3" />
          <rect x={threshX - 46} y={4} width="92" height="20" rx="10" fill="#FAF5FF" stroke="#9333EA" strokeWidth="1.5" />
          <text x={threshX} y={17.5} textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill="#6B21A8">
            τ = {threshold.toFixed(4)}
          </text>

          {/* Axes & Ticks */}
          <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#475569" strokeWidth="1.6" />
          {[0.015, 0.020, 0.025, 0.030, 0.035, 0.040, 0.045].map((tv) => (
            <g key={tv}>
              <line x1={toSvgX(tv)} y1={plotBottom} x2={toSvgX(tv)} y2={plotBottom + 5} stroke="#475569" />
              <text x={toSvgX(tv)} y={plotBottom + 18} textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#475569">
                {tv.toFixed(3)}
              </text>
            </g>
          ))}

          {/* Legend inside SVG */}
          <rect x="65" y="34" width="230" height="54" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <line x1="78" y1="50" x2="100" y2="50" stroke="#0284C7" strokeWidth="3" />
          <text x="108" y="54" fontSize="10.2" fontWeight="700" fill="#0369A1">Células Normais (μ = 0.0261)</text>
          <line x1="78" y1="72" x2="100" y2="72" stroke="#DC2626" strokeWidth="3" />
          <text x="108" y="76" fontSize="10.2" fontWeight="700" fill="#B91C1C">Parasitadas (μ = 0.0308)</text>

          <rect x="685" y="34" width="198" height="36" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="784" y="56" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">
            Área Rosa = Falsos Negativos ({fn})
          </text>
        </svg>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', padding: '8px 10px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#0369A1', fontWeight: 800 }}>PRECISÃO</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0A345D', fontFamily: 'var(--font-mono)' }}>{precisionVal.toFixed(2)}</div>
            <div style={{ fontSize: '0.68rem', color: '#64748B' }}>TP={tp} | FP={fp}</div>
          </div>

          <div style={{ background: recallVal >= 0.80 ? '#F0FDF4' : '#FFF7ED', border: `1.5px solid ${recallVal >= 0.80 ? '#86EFAC' : '#FB923C'}`, padding: '8px 10px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: recallVal >= 0.80 ? '#15803D' : '#C2410C', fontWeight: 800 }}>RECALL (SENSIBILIDADE)</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: recallVal >= 0.80 ? '#166534' : '#B91C1C', fontFamily: 'var(--font-mono)' }}>{(recallVal * 100).toFixed(0)}%</div>
            <div style={{ fontSize: '0.68rem', color: '#475569' }}>Detectou {tp}/500</div>
          </div>

          <div style={{ background: '#FAF5FF', border: '1px solid #E9D5FF', padding: '8px 10px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#6B21A8', fontWeight: 800 }}>F1-SCORE</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#581C87', fontFamily: 'var(--font-mono)' }}>{f1Val.toFixed(2)}</div>
            <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Equilíbrio P / R</div>
          </div>

          <div style={{ background: fn > 100 ? '#FEF2F2' : '#F0FDF4', border: `1.5px solid ${fn > 100 ? '#FCA5A5' : '#86EFAC'}`, padding: '8px 10px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: fn > 100 ? '#B91C1C' : '#15803D', fontWeight: 800 }}>FALSOS NEGATIVOS</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: fn > 100 ? '#DC2626' : '#166534', fontFamily: 'var(--font-mono)' }}>{fn}</div>
            <div style={{ fontSize: '0.68rem', color: '#475569' }}>Infectadas perdidas</div>
          </div>
        </div>
      </div>
    </div>
  );
}
