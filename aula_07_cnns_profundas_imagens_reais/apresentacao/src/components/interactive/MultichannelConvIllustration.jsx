import React from 'react';

export default function MultichannelConvIllustration() {
  const channels = [
    { label: 'Canal R', bg: '#FEE2E2', stroke: '#DC2626', kBg: '#FECACA', y: 24 },
    { label: 'Canal G', bg: '#DCFCE7', stroke: '#16A34A', kBg: '#BBF7D0', y: 124 },
    { label: 'Canal B', bg: '#DBEAFE', stroke: '#2563EB', kBg: '#BFDBFE', y: 224 }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Convolução 3D</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            1 Filtro Convolucional (3×3×3) Soma os 3 Canais em 1 Único Mapa 2D
          </h3>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '10px 14px' }}>
        <svg viewBox="0 0 880 320" style={{ width: '100%', height: 'auto', maxHeight: '330px', display: 'block' }}>
          <defs>
            <marker id="arrowConv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
            </marker>
          </defs>

          {/* Column Titles */}
          <text x="85" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">ENTRADA (3, H, W)</text>
          <text x="275" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">1 FILTRO 3D (3, 3, 3)</text>
          <text x="465" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">MAPAS PARCIAIS</text>
          <text x="745" y="14" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">SAÍDA ÚNICA (1, H, W)</text>

          {channels.map((ch, idx) => (
            <g key={idx} transform={`translate(0, ${ch.y})`}>
              {/* Input Channel 4x4 */}
              <rect x="35" y="8" width="100" height="72" rx="6" fill={ch.bg} stroke={ch.stroke} strokeWidth="2" />
              <text x="85" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill={ch.stroke}>
                {ch.label}
              </text>

              {/* Multiply sign */}
              <text x="175" y="49" textAnchor="middle" fontSize="18" fontWeight="800" fill="#334155">*</text>

              {/* 3x3 Kernel Slice */}
              <g transform="translate(230, 11)">
                <rect width="66" height="66" rx="5" fill={ch.kBg} stroke={ch.stroke} strokeWidth="2" />
                {[1, 2].map((i) => (
                  <React.Fragment key={i}>
                    <line x1={i * 22} y1="0" x2={i * 22} y2="66" stroke={ch.stroke} strokeWidth="1" opacity="0.5" />
                    <line x1="0" y1={i * 22} x2="66" y2={i * 22} stroke={ch.stroke} strokeWidth="1" opacity="0.5" />
                  </React.Fragment>
                ))}
                <text x="33" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">
                  K[{idx}] 3×3
                </text>
              </g>

              {/* Arrow to partial map */}
              <line x1="312" y1="44" x2="388" y2="44" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowConv)" />

              {/* Partial 2D map */}
              <rect x="405" y="12" width="120" height="64" rx="6" fill="#FFFFFF" stroke={ch.stroke} strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="465" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
                Conv2D({ch.label.slice(-1)})
              </text>
              <text x="465" y="58" textAnchor="middle" fontSize="10" fill="#64748B">
                matriz 2D
              </text>

              {/* Arrow converging to Sum */}
              <line x1="532" y1="44" x2="600" y2={160 - ch.y} stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowConv)" />
            </g>
          ))}

          {/* Sum + Bias Circle */}
          <g transform="translate(615, 130)">
            <circle cx="30" cy="30" r="30" fill="#EFF6FF" stroke="#0A345D" strokeWidth="2.5" />
            <text x="30" y="28" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0A345D">Σ</text>
            <text x="30" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0E4E8A">+ viés b</text>
          </g>

          {/* Arrow to final 1-channel output */}
          <line x1="680" y1="160" x2="718" y2="160" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowConv)" />

          {/* Single 2D Output Map */}
          <g transform="translate(725, 100)">
            <rect width="130" height="120" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.5" />
            <text x="65" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803D">
              1 Mapa 2D
            </text>
            <text x="65" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
              Feature Map
            </text>
            <text x="65" y="88" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fill="#0A345D">
              (1, H, W)
            </text>
          </g>
        </svg>
      </div>

      <div style={{
        marginTop: '10px',
        background: '#EFF6FF',
        border: '1px solid #BFDBFE',
        borderRadius: '8px',
        padding: '8px 14px',
        textAlign: 'center',
        fontSize: '0.9rem',
        color: '#0A345D',
        fontWeight: 600
      }}>
        1 filtro 3D gera 1 mapa 2D. Para gerar 32 mapas na saída: <code style={{ fontFamily: 'var(--font-mono)', fontWeight: 800 }}>nn.Conv2d(in_channels=3, out_channels=32, kernel_size=3)</code> cria 32 filtros independentes!
      </div>
    </div>
  );
}
