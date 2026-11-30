import React, { useState } from 'react';
import { Compass } from 'lucide-react';

export default function LatentSpaceVisualizer() {
  const [bottleneckSetting, setBottleneckSetting] = useState('optimal'); // 'tight', 'optimal', 'loose'

  const configs = {
    tight: {
      title: 'Z = 2 (Curto Demais)',
      badgeCls: 'badge-orange',
      summary: 'Colapso dimensional: classes normais e anomalias se esmagam no centro.',
      clusters: [
        { name: 'Normal A (Dígito 0)', color: '#0284C7', fill: '#E0F2FE', ellipse: [255, 145, 42, 32], pts: [[242, 140], [258, 150], [248, 134], [268, 155], [235, 150]] },
        { name: 'Normal B (Dígito 1)', color: '#16A34A', fill: '#DCFCE7', ellipse: [275, 155, 42, 32], pts: [[265, 152], [282, 160], [272, 142], [290, 166], [256, 162]] }
      ],
      anomalies: [[262, 148], [278, 138], [248, 160], [286, 152]]
    },
    optimal: {
      title: 'Z = 32 (Gargalo Ideal)',
      badgeCls: 'badge-green',
      summary: 'Clusters normais coesos e anomalias isoladas em regiões vazias!',
      clusters: [
        { name: 'Normal A (Dígito 0)', color: '#0284C7', fill: '#E0F2FE', ellipse: [145, 105, 52, 36], pts: [[125, 100], [148, 112], [138, 92], [164, 110], [154, 96], [132, 116]] },
        { name: 'Normal B (Dígito 1)', color: '#16A34A', fill: '#DCFCE7', ellipse: [175, 215, 54, 34], pts: [[155, 212], [178, 222], [168, 202], [196, 218], [184, 206], [162, 226]] }
      ],
      anomalies: [[405, 78], [438, 112], [388, 185], [442, 215], [418, 150]]
    },
    loose: {
      title: 'Z = 8.192 (Falso Gargalo EC2)',
      badgeCls: 'badge-orange',
      summary: 'Espaço disperso sem compressão: anomalias misturadas aos dados normais.',
      clusters: [
        { name: 'Normal A (Dígito 0)', color: '#0284C7', fill: 'transparent', ellipse: [265, 150, 175, 95], pts: [[95, 80], [210, 225], [360, 95], [280, 145], [145, 185], [410, 210]] },
        { name: 'Normal B (Dígito 1)', color: '#16A34A', fill: 'transparent', ellipse: [265, 150, 160, 85], pts: [[390, 85], [130, 125], [310, 220], [225, 85], [345, 165], [165, 230]] }
      ],
      anomalies: [[190, 140], [315, 120], [255, 195], [375, 190]]
    }
  };

  const current = configs[bottleneckSetting];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass size={19} color="#0284C7" />
          <h3 style={{ color: '#0A345D', fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>
            Simulador t-SNE 2D: Clusters Normais vs. Anomalias
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className={`btn-interactive ${bottleneckSetting === 'tight' ? 'active' : ''}`}
            onClick={() => setBottleneckSetting('tight')}
          >
            Curto (Z = 2)
          </button>
          <button
            className={`btn-interactive ${bottleneckSetting === 'optimal' ? 'active' : ''}`}
            onClick={() => setBottleneckSetting('optimal')}
          >
            Ideal (Z = 32)
          </button>
          <button
            className={`btn-interactive ${bottleneckSetting === 'loose' ? 'active' : ''}`}
            onClick={() => setBottleneckSetting('loose')}
          >
            Sem Gargalo (Z = 8.192)
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: '16px', flex: 1, alignItems: 'stretch' }}>
        {/* Light-Theme 2D Scatter SVG */}
        <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '12px', border: '1.5px solid #CBD5E1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0A345D' }}>Projeção t-SNE (Dim 1 × Dim 2)</span>
            <span className={`badge-tag ${current.badgeCls}`}>{current.title}</span>
          </div>

          <svg viewBox="0 0 520 285" style={{ width: '100%', height: 'auto', maxHeight: '300px', background: '#FFFFFF', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            {/* Grid lines */}
            {[70, 140, 210].map((y) => (
              <line key={`gy-${y}`} x1="40" y1={y} x2="495" y2={y} stroke="#F1F5F9" strokeWidth="1.2" />
            ))}
            {[130, 230, 330, 430].map((x) => (
              <line key={`gx-${x}`} x1={x} y1="20" x2={x} y2="252" stroke="#F1F5F9" strokeWidth="1.2" />
            ))}
            {/* Axes */}
            <line x1="40" y1="252" x2="498" y2="252" stroke="#64748B" strokeWidth="1.6" />
            <line x1="40" y1="20" x2="40" y2="252" stroke="#64748B" strokeWidth="1.6" />
            <text x="270" y="274" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">Componente t-SNE 1</text>
            <text x="16" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569" transform="rotate(-90 16 138)">Componente t-SNE 2</text>

            {/* Manifold Ellipses */}
            {current.clusters.map((c) => (
              <ellipse
                key={`el-${c.name}`}
                cx={c.ellipse[0]}
                cy={c.ellipse[1]}
                rx={c.ellipse[2]}
                ry={c.ellipse[3]}
                fill={c.fill}
                stroke={c.color}
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
            ))}

            {/* Normal Points */}
            {current.clusters.map((c) =>
              c.pts.map(([px, py], i) => (
                <circle key={`${c.name}-${i}`} cx={px} cy={py} r="6.5" fill={c.color} stroke="#FFFFFF" strokeWidth="1.5" />
              ))
            )}

            {/* Anomaly Outliers (Red Diamonds / Circles) */}
            {current.anomalies.map(([ax, ay], i) => (
              <g key={`anom-${i}`}>
                <circle cx={ax} cy={ay} r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
                <text x={ax} y={ay + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">✕</text>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#0284C7', display: 'inline-block' }} /> Normal A
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#16A34A', display: 'inline-block' }} /> Normal B
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#B91C1C' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FEE2E2', border: '2px solid #DC2626', display: 'inline-block' }} /> Anomalia (Outlier)
            </span>
          </div>
        </div>

        {/* Right Column: All 3 Regimes Visible Simultaneously for PDF */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{
            background: bottleneckSetting === 'tight' ? '#FFF7ED' : '#F8FAFC',
            border: `1.5px solid ${bottleneckSetting === 'tight' ? '#FB923C' : '#E2E8F0'}`,
            borderRadius: '10px',
            padding: '11px 14px'
          }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#C2410C' }}>1. Gargalo Curto (Z = 2)</div>
            <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '3px' }}>
              Sub-capacidade severa: nuvens normais e anomalias colapsam juntas.
            </div>
          </div>

          <div style={{
            background: bottleneckSetting === 'optimal' ? '#F0FDF4' : '#F8FAFC',
            border: `2px solid ${bottleneckSetting === 'optimal' ? '#16A34A' : '#E2E8F0'}`,
            borderRadius: '10px',
            padding: '11px 14px'
          }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#15803D' }}>2. Gargalo Ideal (Z = 32 a 64) ✓</div>
            <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '3px' }}>
              Ilhas semânticas bem definidas e anomalias isoladas no vazio latente.
            </div>
          </div>

          <div style={{
            background: bottleneckSetting === 'loose' ? '#FFF7ED' : '#F8FAFC',
            border: `1.5px solid ${bottleneckSetting === 'loose' ? '#FB923C' : '#E2E8F0'}`,
            borderRadius: '10px',
            padding: '11px 14px'
          }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#C2410C' }}>3. Falso Gargalo (Z = 8.192 — Caso 2)</div>
            <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '3px' }}>
              Memorização de pixels brutos: normais e parasitadas se misturam.
            </div>
          </div>

          <div className="visual-caption" style={{ fontSize: '0.8rem' }}>
            {current.summary}
          </div>
        </div>
      </div>
    </div>
  );
}
