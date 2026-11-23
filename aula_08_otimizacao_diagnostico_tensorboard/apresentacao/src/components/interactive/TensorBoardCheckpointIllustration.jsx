import React from 'react';

export default function TensorBoardCheckpointIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Observabilidade &amp; Persistência</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Comparação de Runs no TensorBoard + Checkpoint via state_dict
          </h3>
        </div>
        <span className="badge-tag badge-green">SummaryWriter + weights_only=True</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        <defs>
          <marker id="arrTB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
          </marker>
        </defs>

        {/* Left: TensorBoard Multi-Run Comparison Mockup */}
        <rect x="16" y="14" width="540" height="364" rx="12" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
        <rect x="16" y="14" width="540" height="38" rx="12" fill="#E0F2FE" />
        <text x="34" y="38" fontSize="11.2" fontWeight="800" fill="#0369A1">
          TensorBoard — runs/aula08_utkface/exp3_age_cnn_principal
        </text>

        {/* Panel 1: Scalars */}
        <rect x="32" y="64" width="246" height="145" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="44" y="84" fontSize="10.2" fontWeight="800" fill="#0A345D">SCALARS: Val_MAE_Anos (Runs)</text>
        <line x1="48" y1="186" x2="262" y2="186" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="48" y1="186" x2="48" y2="96" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M 52 104 Q 120 124, 258 142" fill="none" stroke="#FF7043" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 52 108 Q 110 154, 258 175" fill="none" stroke="#16A34A" strokeWidth="2.8" />
        <text x="155" y="201" textAnchor="middle" fontSize="8.7" fill="#475569">add_scalar("Metricas/Val_MAE_Anos", mae, ep)</text>

        {/* Panel 2: GradNorm & LR */}
        <rect x="294" y="64" width="246" height="145" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="306" y="84" fontSize="10.2" fontWeight="800" fill="#0A345D">DIAGNOSTICO: GradNorm &amp; LR</text>
        <line x1="310" y1="186" x2="524" y2="186" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="310" y1="186" x2="310" y2="96" stroke="#94A3B8" strokeWidth="1.2" />
        <polyline fill="none" stroke="#AB47BC" strokeWidth="2.4" points="314,116 355,134 395,126 440,146 520,152" />
        <polyline fill="none" stroke="#D84315" strokeWidth="2.2" points="314,140 420,140 420,164 520,164" />
        <text x="417" y="201" textAnchor="middle" fontSize="8.7" fill="#475569">add_scalar("Diagnostico/LearningRate", lr, ep)</text>

        {/* Panel 3: Histograms */}
        <rect x="32" y="222" width="246" height="140" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="44" y="242" fontSize="10.2" fontWeight="800" fill="#0A345D">HISTOGRAMS: Pesos &amp; Gradientes</text>
        <path d="M 52 312 Q 100 268, 150 308 T 256 310" fill="rgba(27,181,216,0.2)" stroke="#0284C7" strokeWidth="2" />
        <path d="M 52 296 Q 110 252, 155 292 T 256 296" fill="rgba(22,163,74,0.18)" stroke="#16A34A" strokeWidth="2" />
        <text x="155" y="352" textAnchor="middle" fontSize="8.7" fill="#475569">writer.add_histogram("Pesos/conv1", w, ep)</text>

        {/* Panel 4: Figures */}
        <rect x="294" y="222" width="246" height="140" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="306" y="242" fontSize="10.2" fontWeight="800" fill="#0A345D">IMAGES: Predicoes/Real_vs_Predito</text>
        <line x1="330" y1="332" x2="500" y2="258" stroke="#D84315" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="350" cy="322" r="4" fill="#0284C7" />
        <circle cx="388" cy="302" r="4" fill="#0284C7" />
        <circle cx="426" cy="292" r="4" fill="#0284C7" />
        <circle cx="468" cy="272" r="4" fill="#0284C7" />
        <text x="417" y="352" textAnchor="middle" fontSize="8.5" fill="#475569">writer.add_figure("Predicoes/Real_vs_Predito", fig)</text>

        {/* Arrow from Training to Checkpoint */}
        <line x1="560" y1="196" x2="594" y2="196" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrTB)" />

        {/* Right: Checkpoint Gate & Reload */}
        <rect x="600" y="14" width="344" height="364" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.2" />
        <text x="772" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#15803D">
          Checkpoint Inteligente (state_dict)
        </text>

        <rect x="620" y="60" width="304" height="72" rx="8" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="772" y="83" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">
          1. Gatilho na Validação
        </text>
        <text x="772" y="103" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">
          if val_loss &lt; best_val_loss:
        </text>
        <text x="772" y="121" textAnchor="middle" fontSize="10" fill="#475569">
          Ignora épocas tardias com overfitting
        </text>

        <line x1="772" y1="134" x2="772" y2="154" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrTB)" />

        <rect x="620" y="158" width="304" height="74" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.8" />
        <text x="772" y="180" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">
          2. Salva Dicionário de Tensores
        </text>
        <text x="772" y="200" textAnchor="middle" fontSize="9.4" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0F172A">
          torch.save(ckpt, "age_cnn_best.pt")
        </text>
        <text x="772" y="219" textAnchor="middle" fontSize="10" fill="#15803D">
          Portável e seguro (nunca salve objeto inteiro!)
        </text>

        <line x1="772" y1="234" x2="772" y2="254" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrTB)" />

        <rect x="620" y="258" width="304" height="102" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="772" y="280" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
          3. Recarga Segura no Teste / Produção
        </text>
        <text x="772" y="302" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#0A345D">
          m = AgeCNN().to(device)
        </text>
        <text x="772" y="321" textAnchor="middle" fontSize="9.3" fontFamily="Fira Code, monospace" fill="#0A345D">
          ckpt = torch.load(path, weights_only=True)
        </text>
        <text x="772" y="340" textAnchor="middle" fontSize="9.3" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">
          m.load_state_dict(ckpt["model_state_dict"])
        </text>
      </svg>

      <div className="visual-caption">
        Enquanto o TensorBoard compara múltiplos experimentos lado a lado, o checkpoint guarda somente os pesos da época de menor erro.
      </div>
    </div>
  );
}
