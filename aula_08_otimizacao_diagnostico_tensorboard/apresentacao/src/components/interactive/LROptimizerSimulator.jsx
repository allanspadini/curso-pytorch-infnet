import React, { useState, useMemo } from 'react';
import { Gauge } from 'lucide-react';

export default function LROptimizerSimulator() {
  const [schedulerType, setSchedulerType] = useState('plateau'); // 'plateau', 'cosine', 'onecycle', 'step', 'constant'
  const [maxLR, setMaxLR] = useState(0.0015);
  const [totalEpochs] = useState(30);
  const [warmupEpochs, setWarmupEpochs] = useState(4);

  const simData = useMemo(() => {
    const points = [];
    const minLR = maxLR * 0.05;

    for (let epoch = 0; epoch <= totalEpochs; epoch++) {
      let lr = maxLR;

      if (schedulerType === 'constant') {
        lr = maxLR;
      } else if (schedulerType === 'step') {
        const drops = Math.floor(epoch / 10);
        lr = maxLR * Math.pow(0.3, drops);
      } else if (schedulerType === 'plateau') {
        if (epoch < 10) lr = maxLR;
        else if (epoch < 19) lr = maxLR * 0.5;
        else if (epoch < 25) lr = maxLR * 0.25;
        else lr = maxLR * 0.125;
      } else if (schedulerType === 'cosine') {
        if (epoch < warmupEpochs && warmupEpochs > 0) {
          lr = minLR + (maxLR - minLR) * (epoch / warmupEpochs);
        } else {
          const progress = (epoch - warmupEpochs) / Math.max(1, totalEpochs - warmupEpochs);
          lr = minLR + 0.5 * (maxLR - minLR) * (1 + Math.cos(Math.PI * progress));
        }
      } else if (schedulerType === 'onecycle') {
        const peakEpoch = totalEpochs * 0.3;
        if (epoch <= peakEpoch) {
          lr = minLR + (maxLR - minLR) * (epoch / peakEpoch);
        } else {
          const progress = (epoch - peakEpoch) / (totalEpochs - peakEpoch);
          lr = minLR + 0.5 * (maxLR - minLR) * (1 + Math.cos(Math.PI * progress));
        }
      }

      let baseLoss = 14.0 * Math.exp(-epoch / (schedulerType === 'constant' ? 14 : 7.5)) + 1.8;
      if (schedulerType === 'constant') baseLoss += 1.4;
      if (schedulerType === 'plateau' && epoch >= 10) baseLoss -= 0.45;

      points.push({ epoch, lr, loss: Math.max(1.5, baseLoss) });
    }

    return points;
  }, [schedulerType, maxLR, totalEpochs, warmupEpochs]);

  const tips = {
    plateau: 'ReduceLROnPlateau monitora val_loss: se estagnar por patience épocas, reduz η pela metade para refinar a regressão.',
    cosine: 'Cosine + Warmup sobe suavemente nas primeiras épocas e decai em cosseno até o final do treino.',
    onecycle: 'OneCycleLR acelera a exploração no pico e depois reduz drasticamente para estabilizar no mínimo.',
    step: 'StepLR reduz a taxa em degraus fixos (a cada N épocas), independente da curva real de validação.',
    constant: 'Sem scheduler, a rede continua dando passos grandes perto do mínimo e oscila sem refinar o erro em anos.'
  };

  return (
    <div className="sim-container" style={{ gridTemplateColumns: '320px 1fr', height: '100%' }}>
      {/* Painel de Controles */}
      <div className="sim-controls-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0A345D', fontWeight: 800, fontSize: '0.92rem' }}>
          <Gauge size={18} color="#0284C7" /> Agendadores de LR (Schedulers)
        </div>

        <div className="control-group">
          <label>Estratégia de Decaimento:</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            {[
              { id: 'plateau', name: 'ReduceLROnPlateau' },
              { id: 'cosine', name: 'Cosine + Warmup' },
              { id: 'onecycle', name: 'OneCycleLR' },
              { id: 'step', name: 'StepLR (Degraus)' },
              { id: 'constant', name: 'LR Constante' }
            ].map((sch) => (
              <button
                key={sch.id}
                onClick={() => setSchedulerType(sch.id)}
                style={{
                  padding: '7px 6px',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  borderRadius: '6px',
                  border: '1.5px solid',
                  borderColor: schedulerType === sch.id ? '#0284C7' : '#CBD5E1',
                  background: schedulerType === sch.id ? '#E0F2FE' : '#FFFFFF',
                  color: schedulerType === sch.id ? '#0369A1' : '#334155',
                  cursor: 'pointer',
                  gridColumn: sch.id === 'plateau' ? 'span 2' : 'auto'
                }}
              >
                {sch.name}
              </button>
            ))}
          </div>
        </div>

        {schedulerType === 'cosine' && (
          <div className="control-group">
            <label>
              <span>Épocas de Warmup:</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0284C7' }}>{warmupEpochs} ép.</span>
            </label>
            <input
              type="range"
              min="0"
              max="8"
              step="1"
              value={warmupEpochs}
              onChange={(e) => setWarmupEpochs(parseInt(e.target.value, 10))}
            />
          </div>
        )}

        <div className="control-group">
          <label>
            <span>Taxa Inicial (η₀):</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#15803D' }}>{maxLR.toExponential(1)}</span>
          </label>
          <input
            type="range"
            min="0.0003"
            max="0.005"
            step="0.0002"
            value={maxLR}
            onChange={(e) => setMaxLR(parseFloat(e.target.value))}
          />
        </div>

        <div style={{ background: '#EFF6FF', border: '1px solid #BAE6FD', borderRadius: '8px', padding: '10px', marginTop: 'auto' }}>
          <div style={{ fontSize: '0.78rem', color: '#0A345D', lineHeight: 1.45 }}>
            <strong>Comportamento:</strong> {tips[schedulerType]}
          </div>
        </div>
      </div>

      {/* Painel Gráfico Claro */}
      <div className="sim-display-panel">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
          {/* Gráfico 1: LR */}
          <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0A345D', marginBottom: '6px' }}>
              Trajetória da Taxa de Aprendizado η(t)
            </div>
            <svg viewBox="0 0 260 155" style={{ width: '100%', height: 'auto', flex: 1 }}>
              <line x1="34" y1="128" x2="245" y2="128" stroke="#64748B" strokeWidth="1.5" />
              <line x1="34" y1="128" x2="34" y2="16" stroke="#64748B" strokeWidth="1.5" />
              <line x1="34" y1="72" x2="245" y2="72" stroke="#E2E8F0" strokeDasharray="4 4" />
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="3"
                points={simData.map(p => `${34 + (p.epoch / totalEpochs) * 208},${128 - (p.lr / (maxLR * 1.12)) * 102}`).join(' ')}
              />
              <text x="34" y="144" fill="#475569" fontSize="9" fontWeight="600">Época 0</text>
              <text x="242" y="144" fill="#475569" fontSize="9" fontWeight="600" textAnchor="end">Época {totalEpochs}</text>
              <text x="30" y="20" fill="#0284C7" fontSize="9.5" fontWeight="800" textAnchor="end">η</text>
            </svg>
          </div>

          {/* Gráfico 2: Loss */}
          <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0A345D', marginBottom: '6px' }}>
              Convergência do Erro (Validação MSE)
            </div>
            <svg viewBox="0 0 260 155" style={{ width: '100%', height: 'auto', flex: 1 }}>
              <line x1="34" y1="128" x2="245" y2="128" stroke="#64748B" strokeWidth="1.5" />
              <line x1="34" y1="128" x2="34" y2="16" stroke="#64748B" strokeWidth="1.5" />
              <line x1="34" y1="72" x2="245" y2="72" stroke="#E2E8F0" strokeDasharray="4 4" />
              <polyline
                fill="none"
                stroke={schedulerType === 'constant' ? '#D84315' : '#16A34A'}
                strokeWidth="3"
                points={simData.map(p => `${34 + (p.epoch / totalEpochs) * 208},${128 - (p.loss / 17.0) * 102}`).join(' ')}
              />
              <text x="34" y="144" fill="#475569" fontSize="9" fontWeight="600">Época 0</text>
              <text x="242" y="144" fill="#475569" fontSize="9" fontWeight="600" textAnchor="end">Época {totalEpochs}</text>
              <text x="30" y="20" fill="#16A34A" fontSize="9.5" fontWeight="800" textAnchor="end">MSE</text>
            </svg>
          </div>
        </div>

        <div className="visual-caption">
          Regra prática: explore rápido com η₀ no início e reduza a velocidade com <code style={{ fontFamily: 'var(--font-mono)' }}>ReduceLROnPlateau</code> para pousar no mínimo sem oscilar.
        </div>
      </div>
    </div>
  );
}
