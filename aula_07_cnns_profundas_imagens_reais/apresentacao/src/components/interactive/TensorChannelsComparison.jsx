import React from 'react';

export default function TensorChannelsComparison() {
  const grayValues = [
    [0.1, 0.2, 0.8, 0.9],
    [0.2, 0.7, 0.9, 0.4],
    [0.1, 0.8, 0.6, 0.2],
    [0.0, 0.3, 0.2, 0.1]
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Anatomia de Tensores</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Monocanal (1, H, W) vs. Três Canais RGB (3, H, W)
          </h3>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px 16px' }}>
        <svg viewBox="0 0 880 315" style={{ width: '100%', height: 'auto', maxHeight: '335px', display: 'block' }}>
          <defs>
            <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
            </marker>
          </defs>

          {/* LEFT PANEL: MONOCANAL */}
          <g>
            <rect x="20" y="14" width="380" height="250" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="36" y="26" width="170" height="24" rx="12" fill="#E0F2FE" />
            <text x="121" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
              ESCALA DE CINZA (MNIST)
            </text>
            <text x="210" y="72" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0A345D" fontFamily="Outfit, sans-serif">
              Tensor Monocanal: (1, H, W)
            </text>

            {/* Single 4x4 Grayscale Grid */}
            <g transform="translate(122, 92)">
              {grayValues.map((row, r) =>
                row.map((val, c) => {
                  const shade = Math.round(val * 220);
                  const fill = `rgb(${255 - shade}, ${255 - shade}, ${255 - shade})`;
                  const textColor = val > 0.5 ? '#FFFFFF' : '#1E293B';
                  return (
                    <g key={`${r}-${c}`} transform={`translate(${c * 36}, ${r * 36})`}>
                      <rect width="34" height="34" rx="4" fill={fill} stroke="#64748B" strokeWidth="1" />
                      <text x="17" y="21" textAnchor="middle" fontSize="11" fontWeight="600" fill={textColor} fontFamily="Fira Code, monospace">
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })
              )}
              <text x="71" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                Largura (W)
              </text>
              <text x="-14" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" transform="rotate(-90, -14, 72)">
                Altura (H)
              </text>
            </g>

            <text x="330" y="165" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0A345D">
              C = 1
            </text>
            <text x="330" y="182" textAnchor="middle" fontSize="11" fill="#64748B">
              1 matriz 2D
            </text>
          </g>

          {/* VS BADGE */}
          <g>
            <circle cx="440" cy="139" r="18" fill="#0A345D" />
            <text x="440" y="144" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
              VS
            </text>
          </g>

          {/* RIGHT PANEL: 3 CANAIS RGB */}
          <g>
            <rect x="480" y="14" width="380" height="250" rx="12" fill="#FFFFFF" stroke="#1BB5D8" strokeWidth="2" />
            <rect x="496" y="26" width="185" height="24" rx="12" fill="#DCFCE7" />
            <text x="588" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">
              IMAGEM COLORIDA (EUROSAT)
            </text>
            <text x="670" y="72" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0A345D" fontFamily="Outfit, sans-serif">
              Tensor Tridimensional: (3, H, W)
            </text>

            {/* Channel B (Blue - back) */}
            <g transform="translate(625, 92)">
              <rect width="128" height="128" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
              {[1, 2, 3].map((i) => (
                <React.Fragment key={`b-${i}`}>
                  <line x1={i * 32} y1="0" x2={i * 32} y2="128" stroke="#93C5FD" strokeWidth="1" />
                  <line x1="0" y1={i * 32} x2="128" y2={i * 32} stroke="#93C5FD" strokeWidth="1" />
                </React.Fragment>
              ))}
              <rect x="78" y="6" width="44" height="20" rx="4" fill="#2563EB" />
              <text x="100" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
                B (2)
              </text>
            </g>

            {/* Channel G (Green - middle) */}
            <g transform="translate(590, 108)">
              <rect width="128" height="128" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
              {[1, 2, 3].map((i) => (
                <React.Fragment key={`g-${i}`}>
                  <line x1={i * 32} y1="0" x2={i * 32} y2="128" stroke="#86EFAC" strokeWidth="1" />
                  <line x1="0" y1={i * 32} x2="128" y2={i * 32} stroke="#86EFAC" strokeWidth="1" />
                </React.Fragment>
              ))}
              <rect x="78" y="6" width="44" height="20" rx="4" fill="#16A34A" />
              <text x="100" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
                G (1)
              </text>
            </g>

            {/* Channel R (Red - front) */}
            <g transform="translate(555, 124)">
              <rect width="128" height="128" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
              {[1, 2, 3].map((i) => (
                <React.Fragment key={`r-${i}`}>
                  <line x1={i * 32} y1="0" x2={i * 32} y2="128" stroke="#FCA5A5" strokeWidth="1" />
                  <line x1="0" y1={i * 32} x2="128" y2={i * 32} stroke="#FCA5A5" strokeWidth="1" />
                </React.Fragment>
              ))}
              <rect x="78" y="6" width="44" height="20" rx="4" fill="#DC2626" />
              <text x="100" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
                R (0)
              </text>
              <text x="64" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991B1B">
                H × W
              </text>
            </g>

            <line x1="555" y1="116" x2="625" y2="84" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowBlue)" />
            <text x="538" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
              C = 3
            </text>
            <text x="795" y="165" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0A345D">
              3 matrizes
            </text>
            <text x="795" y="182" textAnchor="middle" fontSize="11" fill="#64748B">
              empilhadas
            </text>
          </g>

          {/* BOTTOM BANNER: PYTORCH NCHW vs HWC */}
          <g>
            <rect x="20" y="274" width="840" height="36" rx="8" fill="#EFF6FF" stroke="#1BB5D8" strokeWidth="1.5" />
            <text x="440" y="297" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0A345D" fontFamily="Fira Code, monospace">
              PyTorch: (N, C, H, W) = (Batch, 3, 64, 64)   |   OpenCV / Matplotlib: (H, W, C) = (64, 64, 3)
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
