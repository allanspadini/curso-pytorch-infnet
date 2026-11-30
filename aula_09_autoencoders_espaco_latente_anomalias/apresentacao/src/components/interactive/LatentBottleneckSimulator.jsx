import React, { useState } from 'react';
import { Sliders } from 'lucide-react';

export default function LatentBottleneckSimulator() {
  const inputPixels = 4096; // 64x64
  const [latentDim, setLatentDim] = useState(32);
  const [selectedSample, setSelectedSample] = useState('cell'); // 'cell', 'digit', 'gear'

  const compressionRatio = (inputPixels / latentDim).toFixed(1);

  const calculateBlur = (z) => {
    if (z >= 32) return 0;
    const maxBlur = 7.0;
    const norm = Math.log2(z) / Math.log2(32);
    return Math.max(0, parseFloat((maxBlur * (1 - norm)).toFixed(2)));
  };

  const blurAmount = calculateBlur(latentDim);
  const mseNormal = (0.09 / Math.sqrt(latentDim) + 0.008).toFixed(3);
  const mseAnomaly = latentDim >= 512 ? (parseFloat(mseNormal) + 0.004).toFixed(3) : (0.058 - blurAmount * 0.002).toFixed(3);

  let statusBadge = {
    label: 'Gargalo Ideal (Z = 32 a 128)',
    cls: 'badge-green',
    accent: '#16A34A'
  };

  if (latentDim < 16) {
    statusBadge = {
      label: 'Sub-representação (Borrado)',
      cls: 'badge-orange',
      accent: '#D84315'
    };
  } else if (latentDim >= 512) {
    statusBadge = {
      label: 'Falso Gargalo (Cópia Cega)',
      cls: 'badge-orange',
      accent: '#C2410C'
    };
  }

  const renderSampleSVG = (isReconstruction = false) => {
    const filterId = isReconstruction ? `reconBlur_${latentDim}_${selectedSample}` : null;
    const filterUrl = isReconstruction && blurAmount > 0 ? `url(#${filterId})` : undefined;
    const copiesLesion = !isReconstruction || latentDim >= 512;

    return (
      <svg width="116" height="116" viewBox="0 0 100 100" style={{ background: '#F8FAFC', borderRadius: '8px', border: '1px solid #CBD5E1' }}>
        <defs>
          {isReconstruction && blurAmount > 0 && (
            <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation={blurAmount} />
            </filter>
          )}
        </defs>

        <pattern id="lightGrid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
          <path d="M 12.5 0 L 0 0 0 12.5" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
        </pattern>
        <rect width="100" height="100" fill="url(#lightGrid)" />

        <g filter={filterUrl}>
          {selectedSample === 'cell' && (
            <g>
              <circle cx="50" cy="50" r="33" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3.5" />
              <circle cx="46" cy="48" r="14" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.8" />
              {copiesLesion && (
                <g>
                  <circle cx="64" cy="36" r="6.5" fill="#7E22CE" />
                  <circle cx="68" cy="41" r="3.5" fill="#DC2626" />
                </g>
              )}
            </g>
          )}

          {selectedSample === 'digit' && (
            <g stroke="#0A345D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <circle cx="50" cy="34" r="16" stroke="#0284C7" />
              <circle cx="50" cy="66" r="20" stroke="#0A345D" />
            </g>
          )}

          {selectedSample === 'gear' && (
            <g>
              <circle cx="50" cy="50" r="31" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
              <circle cx="50" cy="50" r="13" fill="#FFFFFF" stroke="#0A345D" strokeWidth="3" />
              {copiesLesion && (
                <path d="M 58 23 L 64 38 L 74 33" fill="none" stroke="#DC2626" strokeWidth="3" />
              )}
            </g>
          )}
        </g>
      </svg>
    );
  };

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={18} color="#0284C7" />
          <h3 style={{ color: '#0A345D', fontSize: '1.04rem', fontWeight: 700, margin: 0 }}>
            Simulador: Tamanho de Z vs. Nitidez e Filtragem de Anomalias
          </h3>
        </div>
        <span className={`badge-tag ${statusBadge.cls}`}>
          {statusBadge.label}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '10px' }}>
        {/* Controls Bar */}
        <div style={{
          background: '#F8FAFC',
          padding: '10px 16px',
          borderRadius: '10px',
          border: '1px solid #CBD5E1',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0A345D' }}>Amostra:</span>
              {[
                { id: 'cell', label: '🩸 Célula c/ Parasita' },
                { id: 'digit', label: '🔢 Dígito 8 (MNIST)' },
                { id: 'gear', label: '⚙️ Peça c/ Trinca' }
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSample(s.id)}
                  className={`btn-interactive ${selectedSample === s.id ? 'active' : ''}`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.78rem', color: '#475569', fontWeight: 700 }}>Presets:</span>
              {[4, 32, 64, 1024].map((val) => (
                <button
                  key={val}
                  onClick={() => setLatentDim(val)}
                  className={`btn-interactive ${latentDim === val ? 'active' : ''}`}
                >
                  Z={val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.85rem', fontWeight: 700, color: '#1E293B' }}>
              <span>Dimensão Latente: <strong style={{ color: '#6B21A8', fontFamily: 'var(--font-mono)' }}>Z = {latentDim}</strong></span>
              <span>Compressão: <strong style={{ color: '#0284C7', fontFamily: 'var(--font-mono)' }}>{compressionRatio} : 1</strong></span>
            </div>
            <input
              type="range"
              min="2"
              max="1024"
              step="2"
              value={latentDim}
              onChange={(e) => setLatentDim(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: '#0284C7', cursor: 'pointer' }}
            />
          </div>
        </div>

        {/* Light Theme Visual Pipeline */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          background: '#FFFFFF',
          padding: '12px 18px',
          borderRadius: '10px',
          border: '1.5px solid #CBD5E1'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#EFF6FF', border: '1.5px solid #93C5FD', borderRadius: '10px', padding: '8px 14px', minWidth: '155px' }}>
            <div style={{ fontSize: '0.74rem', color: '#0369A1', fontWeight: 800, marginBottom: '4px' }}>ENTRADA X (64×64)</div>
            {renderSampleSVG(false)}
            <div style={{ fontSize: '0.72rem', color: '#334155', marginTop: '4px', fontWeight: 600 }}>4.096 pixels</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.78rem', color: '#0369A1', fontWeight: 800 }}>Encoder</div>
            <div style={{ fontSize: '1.2rem', color: '#0284C7', fontWeight: 800 }}>━━▶</div>
            <div style={{ fontSize: '0.7rem', color: '#64748B' }}>Conv2d + Pool</div>
          </div>

          <div style={{
            textAlign: 'center',
            background: '#FAF5FF',
            padding: '14px 20px',
            borderRadius: '12px',
            border: '2px solid #A855F7',
            minWidth: '155px'
          }}>
            <div style={{ fontSize: '0.72rem', color: '#6B21A8', fontWeight: 800 }}>GARGALO LATENTE</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#581C87', margin: '4px 0', fontFamily: 'var(--font-mono)' }}>
              Z = {latentDim}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#7E22CE', fontWeight: 700 }}>
              Taxa {compressionRatio}:1
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: 800 }}>Decoder</div>
            <div style={{ fontSize: '1.2rem', color: '#16A34A', fontWeight: 800 }}>━━▶</div>
            <div style={{ fontSize: '0.7rem', color: '#64748B' }}>ConvTranspose2d</div>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: latentDim >= 16 && latentDim < 512 ? '#F0FDF4' : '#FFF7ED',
            border: `1.5px solid ${statusBadge.accent}`,
            borderRadius: '10px',
            padding: '8px 14px',
            minWidth: '155px'
          }}>
            <div style={{ fontSize: '0.74rem', color: statusBadge.accent, fontWeight: 800, marginBottom: '4px' }}>RECONSTRUÇÃO X̂</div>
            {renderSampleSVG(true)}
            <div style={{ fontSize: '0.72rem', color: statusBadge.accent, marginTop: '4px', fontWeight: 700 }}>
              {latentDim < 16 ? 'Contorno borrado' : latentDim >= 512 ? 'Copiou o defeito!' : 'Removeu o defeito ✓'}
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid-3">
          <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', padding: '8px 12px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#0369A1', fontWeight: 800 }}>MSE AMOSTRA NORMAL</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0A345D', fontFamily: 'var(--font-mono)' }}>{mseNormal}</div>
          </div>
          <div style={{ background: '#FAF5FF', border: '1px solid #E9D5FF', padding: '8px 12px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#6B21A8', fontWeight: 800 }}>MSE AMOSTRA ANÔMALA</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#581C87', fontFamily: 'var(--font-mono)' }}>{mseAnomaly}</div>
          </div>
          <div style={{ background: latentDim >= 16 && latentDim < 512 ? '#F0FDF4' : '#FFF7ED', border: `1px solid ${latentDim >= 16 && latentDim < 512 ? '#86EFAC' : '#FDBA74'}`, padding: '8px 12px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: statusBadge.accent, fontWeight: 800 }}>SEPARAÇÃO DE ANOMALIAS</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: statusBadge.accent }}>
              {latentDim < 16 ? 'Fraca (tudo borra)' : latentDim >= 512 ? 'Nula (copia tudo)' : 'Alta (ΔMSE nítido)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
