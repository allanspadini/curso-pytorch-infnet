import React, { useState } from 'react';
import { BarChart2, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function TrainingDiagnosticsWidget() {
  const [normType, setNormType] = useState('batchnorm');
  const [useDropout, setUseDropout] = useState(true);
  const [useClipping, setUseClipping] = useState(true);

  const generateCurves = () => {
    const trainLoss = [];
    const valLoss = [];
    const gradNorms = [];

    for (let epoch = 1; epoch <= 30; epoch++) {
      let tLoss = 22.0 * Math.exp(-epoch / 7) + 2.4;
      let vLoss = 23.0 * Math.exp(-epoch / 8) + 3.0;
      let gNorm = 6.5 * Math.exp(-epoch / 10) + 0.65;

      if (normType === 'batchnorm') {
        tLoss *= 0.85;
        vLoss *= 0.85;
        gNorm *= 0.72;
      } else if (normType === 'layernorm') {
        tLoss *= 0.92;
        vLoss *= 0.92;
        gNorm *= 0.82;
      } else {
        if (epoch % 5 === 0) {
          vLoss += 4.2;
          gNorm += 5.8;
        }
      }

      if (!useDropout && epoch > 10) {
        vLoss += (epoch - 10) * 0.38;
      } else if (useDropout) {
        vLoss *= 0.94;
      }

      if (useClipping) {
        gNorm = Math.min(1.0, gNorm * 0.45);
      } else if (normType === 'none' && epoch % 5 === 0) {
        gNorm += 3.0;
      }

      trainLoss.push(Math.max(1.2, tLoss));
      valLoss.push(Math.max(1.5, vLoss));
      gradNorms.push(Math.max(0.25, gNorm));
    }

    return { trainLoss, valLoss, gradNorms };
  };

  const { trainLoss, valLoss, gradNorms } = generateCurves();
  const finalTrainLoss = trainLoss[trainLoss.length - 1];
  const finalValLoss = valLoss[valLoss.length - 1];
  const gap = Math.abs(finalValLoss - finalTrainLoss);
  const maxGrad = Math.max(...gradNorms);

  return (
    <div className="interactive-container">
      <div className="interactive-header" style={{ flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart2 size={20} color="#0284C7" />
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Painel Simulado de Diagnóstico (Curvas de Loss &amp; Norma L2)
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[
              { id: 'none', label: 'Sem Norm' },
              { id: 'batchnorm', label: 'BatchNorm2d' },
              { id: 'layernorm', label: 'LayerNorm' }
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setNormType(type.id)}
                className={`btn-interactive ${normType === type.id ? 'active' : ''}`}
                style={{ padding: '4px 10px', fontSize: '0.76rem' }}
              >
                {type.label}
              </button>
            ))}
          </div>

          <label style={{ fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700, color: useDropout ? '#15803D' : '#C2410C' }}>
            <input type="checkbox" checked={useDropout} onChange={e => setUseDropout(e.target.checked)} style={{ accentColor: '#16A34A' }} />
            Dropout (0.25)
          </label>

          <label style={{ fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700, color: useClipping ? '#0369A1' : '#C2410C' }}>
            <input type="checkbox" checked={useClipping} onChange={e => setUseClipping(e.target.checked)} style={{ accentColor: '#0284C7' }} />
            Clip Norm (1.0)
          </label>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', flex: 1 }}>
        {/* Plot 1: Loss Curves */}
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', padding: '12px', borderRadius: '10px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.85rem', color: '#0A345D', fontWeight: 800 }}>Perda MSE (Treino vs. Validação)</span>
            <span style={{ fontSize: '0.74rem', color: '#475569', fontFamily: 'var(--font-mono)' }}>
              Treino: {finalTrainLoss.toFixed(1)} | Val: {finalValLoss.toFixed(1)}
            </span>
          </div>
          <svg viewBox="0 0 320 155" style={{ width: '100%', height: 'auto', flex: 1, background: '#FFFFFF', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
            <line x1="28" y1="135" x2="305" y2="135" stroke="#64748B" strokeWidth="1.5" />
            <line x1="28" y1="135" x2="28" y2="14" stroke="#64748B" strokeWidth="1.5" />
            <path
              d={`M ${trainLoss.map((val, idx) => `${(idx / 29) * 270 + 30},${135 - Math.min(115, (val / 28) * 115)}`).join(' L ')}`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.6"
            />
            <path
              d={`M ${valLoss.map((val, idx) => `${(idx / 29) * 270 + 30},${135 - Math.min(115, (val / 28) * 115)}`).join(' L ')}`}
              fill="none"
              stroke="#D84315"
              strokeWidth="2.6"
              strokeDasharray="5 4"
            />
            <text x="34" y="149" fontSize="8.5" fill="#475569">Época 1</text>
            <text x="298" y="149" fontSize="8.5" fill="#475569" textAnchor="end">Época 30</text>
          </svg>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', fontSize: '0.78rem', marginTop: '6px', fontWeight: 700 }}>
            <span style={{ color: '#0284C7' }}>━━ MSE Treino</span>
            <span style={{ color: '#D84315' }}>┈ MSE Validação</span>
          </div>
        </div>

        {/* Plot 2: Gradient Norms */}
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', padding: '12px', borderRadius: '10px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.85rem', color: '#0A345D', fontWeight: 800 }}>Norma dos Gradientes ||∇L||₂</span>
            <span style={{ fontSize: '0.74rem', color: maxGrad > 3 ? '#C2410C' : '#15803D', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              Pico: {maxGrad.toFixed(2)}
            </span>
          </div>
          <svg viewBox="0 0 320 155" style={{ width: '100%', height: 'auto', flex: 1, background: '#FFFFFF', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
            <line x1="28" y1="135" x2="305" y2="135" stroke="#64748B" strokeWidth="1.5" />
            <line x1="28" y1="135" x2="28" y2="14" stroke="#64748B" strokeWidth="1.5" />
            <line x1="28" y1={135 - (1.0 / 12) * 115} x2="305" y2={135 - (1.0 / 12) * 115} stroke="#0A345D" strokeWidth="1" strokeDasharray="3 3" />
            <path
              d={`M ${gradNorms.map((val, idx) => `${(idx / 29) * 270 + 30},${135 - Math.min(115, (val / 12) * 115)}`).join(' L ')}`}
              fill="none"
              stroke={maxGrad > 3 ? '#D84315' : '#16A34A'}
              strokeWidth="2.6"
            />
            <text x="300" y={131 - (1.0 / 12) * 115} fontSize="8" fill="#0A345D" textAnchor="end" fontWeight="700">max_norm=1.0</text>
            <text x="34" y="149" fontSize="8.5" fill="#475569">Época 1</text>
            <text x="298" y="149" fontSize="8.5" fill="#475569" textAnchor="end">Época 30</text>
          </svg>
          <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#334155', marginTop: '6px', fontWeight: 600 }}>
            Estado: <strong style={{ color: maxGrad <= 1.2 ? '#15803D' : '#C2410C' }}>{maxGrad <= 1.2 ? 'Gradientes Contidos e Suaves' : 'Picos de Gradiente Detectados!'}</strong>
          </div>
        </div>
      </div>

      {/* Diagnostic Banner */}
      <div style={{
        marginTop: '10px',
        padding: '9px 14px',
        background: (gap > 3.5 || maxGrad > 3) ? '#FFF7ED' : '#F0FDF4',
        border: `1.5px solid ${(gap > 3.5 || maxGrad > 3) ? '#F97316' : '#16A34A'}`,
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '0.84rem',
        color: '#0A345D'
      }}>
        {(gap > 3.5 || maxGrad > 3) ? <ShieldAlert color="#D84315" size={20} /> : <CheckCircle2 color="#16A34A" size={20} />}
        <span>
          <strong>Gap Treino/Validação:</strong> {gap.toFixed(2)} — {' '}
          {gap > 3.5
            ? 'Overfitting visível! Ative Dropout e BatchNorm2d para generalizar em rostos inéditos.'
            : (maxGrad > 3 ? 'Instabilidade numérica! Ative Clip Norm (1.0) para evitar saltos bruscos.' : 'Treinamento estável, regularizado e com ótima generalização.')}
        </span>
      </div>
    </div>
  );
}
