import React from 'react';

export default function LatentProjectionPipelineIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Questão 5 do Estudo de Caso 2</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Pipeline de Inspeção Visual: Projeção do Espaço Latente Z em 2D
          </h3>
        </div>
        <span className="badge-tag badge-cyan">PCA (Linear) &amp; t-SNE / UMAP</span>
      </div>

      <svg viewBox="0 0 980 390" style={{ width: '100%', height: 'auto', maxHeight: '420px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="lpArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
        </defs>

        {/* STEP 1: Unseen Test Batch */}
        <rect x="16" y="42" width="166" height="236" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
        <rect x="32" y="56" width="76" height="22" rx="11" fill="#DBEAFE" />
        <text x="70" y="71" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">ETAPA 1</text>
        <text x="99" y="100" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0A345D">Amostras Teste</text>

        <rect x="42" y="118" width="52" height="52" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.8" />
        <circle cx="68" cy="144" r="14" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
        <text x="68" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fill="#15803D">Normal</text>

        <rect x="104" y="118" width="52" height="52" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
        <circle cx="130" cy="144" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <circle cx="136" cy="139" r="4" fill="#DC2626" />
        <text x="130" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B91C1C">Anômala</text>

        <text x="99" y="218" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#334155">N × 1 × 64 × 64</text>
        <text x="99" y="238" textAnchor="middle" fontSize="9.5" fill="#64748B">4.096 dims/img</text>

        <line x1="186" y1="160" x2="218" y2="160" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#lpArr)" />

        {/* STEP 2: Frozen Encoder */}
        <rect x="224" y="42" width="172" height="236" rx="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
        <rect x="240" y="56" width="76" height="22" rx="11" fill="#E2E8F0" />
        <text x="278" y="71" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">ETAPA 2</text>
        <text x="310" y="100" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0A345D">Só o Encoder</text>

        <polygon points="252,120 368,140 368,180 252,200" fill="#DBEAFE" stroke="#0284C7" strokeWidth="2" />
        <text x="310" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">z = encoder(x)</text>
        <text x="310" y="224" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#0369A1">model.eval()</text>
        <text x="310" y="244" textAnchor="middle" fontSize="9.5" fill="#64748B">Decoder descartado</text>

        <line x1="400" y1="160" x2="432" y2="160" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#lpArr)" />

        {/* STEP 3: Latent Matrix + PCA/t-SNE */}
        <rect x="438" y="42" width="192" height="236" rx="12" fill="#FAF5FF" stroke="#D8B4FE" strokeWidth="1.8" />
        <rect x="454" y="56" width="76" height="22" rx="11" fill="#F3E8FF" />
        <text x="492" y="71" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6B21A8">ETAPA 3</text>
        <text x="534" y="100" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#581C87">Redução 32D → 2D</text>

        <rect x="462" y="118" width="144" height="44" rx="8" fill="#FFFFFF" stroke="#A855F7" strokeWidth="1.6" />
        <text x="534" y="138" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#6B21A8">Z ∈ ℝ^(N × 32)</text>
        <text x="534" y="153" textAnchor="middle" fontSize="9" fill="#64748B">Invisível a olho nu</text>

        <rect x="462" y="176" width="144" height="78" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.6" />
        <text x="534" y="198" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#581C87">PCA / t-SNE / UMAP</text>
        <text x="534" y="217" textAnchor="middle" fontSize="9.5" fill="#475569">Preserva vizinhança</text>
        <text x="534" y="234" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#7E22CE">→ (z_x, z_y) ∈ ℝ²</text>

        <line x1="634" y1="160" x2="666" y2="160" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#lpArr)" />

        {/* STEP 4: 2D Scatter Audit Plot */}
        <rect x="672" y="24" width="292" height="272" rx="12" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <text x="818" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">
          ETAPA 4 — Mapa 2D Auditável
        </text>

        {/* Light Plot Canvas */}
        <rect x="692" y="60" width="252" height="186" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="712" y1="226" x2="928" y2="226" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="712" y1="74" x2="712" y2="226" stroke="#94A3B8" strokeWidth="1.4" />

        {/* Compact Normal Manifold Cluster */}
        <ellipse cx="776" cy="162" rx="46" ry="34" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" strokeDasharray="4 3" />
        {[
          [758, 155], [774, 148], [788, 164], [766, 174], [795, 152], [750, 166], [780, 160], [770, 139]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#16A34A" />
        ))}
        <text x="776" y="212" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">Cluster Normal Coeso</text>

        {/* Distant Anomaly Points */}
        {[
          [884, 96], [906, 114], [872, 122], [912, 88]
        ].map(([cx, cy], idx) => (
          <g key={`an-${idx}`}>
            <circle cx={cx} cy={cy} r="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="2.5" fill="#DC2626" />
          </g>
        ))}
        <text x="890" y="142" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B91C1C">Anomalias Fora!</text>

        <text x="818" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
          Cor aplicada só no plot (não usada no treino!)
        </text>

        {/* Bottom Synthesis Boxes */}
        <rect x="16" y="314" width="466" height="58" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="249" y="338" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          O que esperamos em um Autoencoder bem treinado?
        </text>
        <text x="249" y="357" textAnchor="middle" fontSize="10.2" fill="#334155">
          Nuvem normal compacta + amostras parasitadas afastadas na periferia.
        </text>

        <rect x="500" y="314" width="464" height="58" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
        <text x="732" y="338" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          O que a ausência do t-SNE escondeu no Caso 2?
        </text>
        <text x="732" y="357" textAnchor="middle" fontSize="10.2" fill="#334155">
          Normais e parasitadas estavam misturadas no falso gargalo Z = 8.192!
        </text>
      </svg>

      <div className="visual-caption">
        Sem visualizar <code style={{ fontFamily: 'var(--font-mono)' }}>Z</code> com t-SNE/UMAP, não sabemos se a falha está na representação do Encoder ou apenas no limiar.
      </div>
    </div>
  );
}
