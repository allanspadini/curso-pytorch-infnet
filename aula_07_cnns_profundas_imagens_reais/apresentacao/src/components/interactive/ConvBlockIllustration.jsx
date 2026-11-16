import React from 'react';

export default function ConvBlockIllustration() {
  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Anatomia Modular</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Bloco Convolucional Padrão e Cabeça de Classificação
          </h3>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px 14px' }}>
        <svg viewBox="0 0 880 310" style={{ width: '100%', height: 'auto', maxHeight: '325px', display: 'block' }}>
          <defs>
            <marker id="arrowBlk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
            </marker>
          </defs>

          {/* TOP: Bloco Convolucional Repetível */}
          <rect x="20" y="14" width="840" height="135" rx="12" fill="#FFFFFF" stroke="#0A345D" strokeWidth="2" />
          <rect x="34" y="24" width="275" height="22" rx="11" fill="#E0F2FE" />
          <text x="171" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
            BLOCO CONVOLUCIONAL MODULAR (×3)
          </text>

          {[
            { x: 40, title: 'nn.Conv2d', sub: 'k=3, padding=1', note: 'Extrai padrões', bg: '#EFF6FF', border: '#0284C7' },
            { x: 250, title: 'nn.BatchNorm2d', sub: 'Normaliza canais', note: 'Estabiliza treino', bg: '#F0FDF4', border: '#16A34A' },
            { x: 460, title: 'nn.ReLU', sub: 'max(0, x)', note: 'Não-linearidade', bg: '#FAF5FF', border: '#9333EA' },
            { x: 670, title: 'nn.MaxPool2d(2)', sub: 'Stride = 2', note: 'Reduz H, W pela ½', bg: '#FFF7ED', border: '#EA580C' }
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, 58)`}>
              <rect width="170" height="74" rx="10" fill={b.bg} stroke={b.border} strokeWidth="2" />
              <text x="85" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0A345D" fontFamily="Fira Code, monospace">
                {b.title}
              </text>
              <text x="85" y="44" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                {b.sub}
              </text>
              <text x="85" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={b.border}>
                {b.note}
              </text>
              {i < 3 && (
                <line x1="172" y1="37" x2="206" y2="37" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowBlk)" />
              )}
            </g>
          ))}

          {/* BOTTOM: Cabeça de Classificação */}
          <rect x="20" y="165" width="840" height="132" rx="12" fill="#FFFFFF" stroke="#7E22CE" strokeWidth="2" />
          <rect x="34" y="175" width="235" height="22" rx="11" fill="#F3E8FF" />
          <text x="151" y="190" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7E22CE">
            CABEÇA DE CLASSIFICAÇÃO
          </text>

          {[
            { x: 40, title: 'nn.Flatten()', sub: '(128,8,8) → 8192', note: 'Vetor 1D', bg: '#F8FAFC', border: '#64748B' },
            { x: 250, title: 'nn.Dropout(0.4)', sub: 'Desliga 40% no treino', note: 'Anti-overfitting', bg: '#FEF2F2', border: '#DC2626' },
            { x: 460, title: 'nn.Linear(8192,256)', sub: '+ ReLU + Dropout', note: 'Combina features', bg: '#EFF6FF', border: '#0284C7' },
            { x: 670, title: 'nn.Linear(256, 10)', sub: '10 Logits Puros', note: 'CrossEntropyLoss', bg: '#F0FDF4', border: '#16A34A' }
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, 208)`}>
              <rect width="170" height="74" rx="10" fill={b.bg} stroke={b.border} strokeWidth="2" />
              <text x="85" y="25" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0A345D" fontFamily="Fira Code, monospace">
                {b.title}
              </text>
              <text x="85" y="44" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                {b.sub}
              </text>
              <text x="85" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={b.border}>
                {b.note}
              </text>
              {i < 3 && (
                <line x1="172" y1="37" x2="206" y2="37" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowBlk)" />
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
