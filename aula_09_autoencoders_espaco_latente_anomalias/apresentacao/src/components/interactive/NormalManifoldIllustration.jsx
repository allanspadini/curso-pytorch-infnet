import React from 'react';

export default function NormalManifoldIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-green">Treino 100% Saudável</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Como o Autoencoder Detecta um Parasita que Ele Nunca Viu?
          </h3>
        </div>
        <span className="badge-tag badge-orange">Alarme por Residual |X - X̂|²</span>
      </div>

      <svg viewBox="0 0 980 390" style={{ width: '100%', height: 'auto', maxHeight: '420px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="nmArrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
          <marker id="nmArrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        {/* TOP LANE: HEALTHY CELL (LOW MSE) */}
        <rect x="16" y="14" width="948" height="172" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
        <rect x="34" y="28" width="236" height="24" rx="12" fill="#DCFCE7" stroke="#22C55E" />
        <text x="152" y="44" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">
          CENÁRIO A — CÉLULA NÃO INFECTADA
        </text>

        {/* Healthy Input */}
        <g transform="translate(52, 62)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
          <circle cx="44" cy="46" r="12" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0A345D">Entrada X</text>
        </g>

        <line x1="162" y1="110" x2="210" y2="110" stroke="#16A34A" strokeWidth="2.4" markerEnd="url(#nmArrG)" />

        {/* Trained Normal Manifold AE */}
        <g transform="translate(220, 70)">
          <polygon points="0,6 70,24 70,56 0,74" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.6" />
          <rect x="76" y="20" width="64" height="40" rx="6" fill="#FAF5FF" stroke="#9333EA" strokeWidth="1.8" />
          <text x="108" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6B21A8">Z Normal</text>
          <polygon points="146,24 216,6 216,74 146,56" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <text x="108" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">Codifica perfeitamente</text>
        </g>

        <line x1="448" y1="110" x2="496" y2="110" stroke="#16A34A" strokeWidth="2.4" markerEnd="url(#nmArrG)" />

        {/* Healthy Reconstruction */}
        <g transform="translate(508, 62)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
          <circle cx="44" cy="46" r="12" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">Saída X̂ ≈ X</text>
        </g>

        <text x="630" y="116" textAnchor="middle" fontSize="18" fontWeight="800" fill="#475569">⇒</text>

        {/* Clean Residual Map */}
        <g transform="translate(658, 62)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#F8FAFC" stroke="#86EFAC" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="48" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">Sem Resíduo</text>
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">|X - X̂|² ≈ 0</text>
        </g>

        {/* Result Pill Normal */}
        <rect x="778" y="76" width="166" height="68" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <text x="861" y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">MSE = 0.014 &lt; τ</text>
        <text x="861" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">✓ NORMAL</text>

        {/* BOTTOM LANE: PARASITIZED CELL (HIGH MSE) */}
        <rect x="16" y="204" width="948" height="172" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2" />
        <rect x="34" y="218" width="256" height="24" rx="12" fill="#FFEDD5" stroke="#EA580C" />
        <text x="162" y="234" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2410C">
          CENÁRIO B — CÉLULA PARASITADA (INÉDITA)
        </text>

        {/* Parasitized Input */}
        <g transform="translate(52, 252)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
          <circle cx="44" cy="46" r="12" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          {/* Malaria Parasite Spot */}
          <circle cx="62" cy="34" r="7.5" fill="#7E22CE" />
          <circle cx="66" cy="38" r="4" fill="#DC2626" />
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">X c/ Parasita</text>
        </g>

        <line x1="162" y1="300" x2="210" y2="300" stroke="#DC2626" strokeWidth="2.4" markerEnd="url(#nmArrR)" />

        {/* Bottleneck Blocks Parasite */}
        <g transform="translate(220, 260)">
          <polygon points="0,6 70,24 70,56 0,74" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.6" />
          <rect x="76" y="20" width="64" height="40" rx="6" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2" />
          <text x="108" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6B21A8">Bloqueia!</text>
          <polygon points="146,24 216,6 216,74 146,56" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <text x="108" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#C2410C">Projeta no manifold sadio</text>
        </g>

        <line x1="448" y1="300" x2="496" y2="300" stroke="#DC2626" strokeWidth="2.4" markerEnd="url(#nmArrR)" />

        {/* Reconstructed WITHOUT Parasite */}
        <g transform="translate(508, 252)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
          <circle cx="44" cy="46" r="12" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#C2410C">X̂ &quot;Limpa&quot;</text>
        </g>

        <text x="630" y="306" textAnchor="middle" fontSize="18" fontWeight="800" fill="#DC2626">⇒</text>

        {/* Bright Residual Hotspot */}
        <g transform="translate(658, 252)">
          <rect x="0" y="0" width="96" height="96" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <circle cx="48" cy="48" r="30" fill="none" stroke="#FECACA" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="63" cy="35" r="13" fill="#FCA5A5" opacity="0.65" />
          <circle cx="63" cy="35" r="7.5" fill="#DC2626" />
          <text x="48" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">Pico no Parasita!</text>
        </g>

        {/* Result Pill Anomaly */}
        <rect x="778" y="266" width="166" height="68" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.2" />
        <text x="861" y="292" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B91C1C">MSE = 0.052 &gt; τ</text>
        <text x="861" y="314" textAnchor="middle" fontSize="12" fontWeight="800" fill="#DC2626">🚨 ANOMALIA!</text>
      </svg>

      <div className="visual-caption">
        Treinado só com células saudáveis, o Decoder reconstrói a versão sadia e a diferença <code style={{ fontFamily: 'var(--font-mono)' }}>|X - X̂|²</code> destaca exatamente a lesão!
      </div>
    </div>
  );
}
