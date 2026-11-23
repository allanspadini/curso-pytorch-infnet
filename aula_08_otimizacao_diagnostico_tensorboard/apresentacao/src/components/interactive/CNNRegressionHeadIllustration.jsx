import React from 'react';

export default function CNNRegressionHeadIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Arquitetura &amp; Função de Perda</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Cabeça de Classificação (Aula 07) vs. Cabeça de Regressão (Aula 08)
          </h3>
        </div>
        <span className="badge-tag badge-green">Mesmo Pipeline torchvision.transforms</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        <defs>
          <marker id="arrHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
          </marker>
        </defs>

        {/* Top Card: EuroSAT Classification */}
        <rect x="20" y="16" width="920" height="122" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="36" y="28" width="235" height="24" rx="12" fill="#E0F2FE" />
        <text x="153" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
          AULA 07: CLASSIFICAÇÃO (EUROSAT)
        </text>

        <rect x="36" y="64" width="180" height="54" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="126" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A345D">Backbone CNN</text>
        <text x="126" y="106" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#475569">Flatten → 256 feats</text>

        <line x1="220" y1="91" x2="262" y2="91" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="268" y="64" width="205" height="54" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="370" y="87" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0369A1">nn.Linear(256, 10)</text>
        <text x="370" y="106" textAnchor="middle" fontSize="10" fill="#334155">10 logits (1 por classe)</text>

        <line x1="477" y1="91" x2="519" y2="91" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="525" y="64" width="200" height="54" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="625" y="87" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0369A1">CrossEntropyLoss()</text>
        <text x="625" y="106" textAnchor="middle" fontSize="10" fill="#334155">Softmax interno → Probs</text>

        <line x1="729" y1="91" x2="765" y2="91" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="771" y="64" width="150" height="54" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="846" y="87" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">Métricas</text>
        <text x="846" y="106" textAnchor="middle" fontSize="10" fill="#475569">Acurácia / F1</text>

        {/* Middle Card: AgeCNN Regression */}
        <rect x="20" y="152" width="920" height="132" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.2" />
        <rect x="36" y="164" width="285" height="24" rx="12" fill="#DCFCE7" />
        <text x="178" y="180" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          AULA 08: REGRESSÃO VISUAL (UTKFACE • KAGGLE)
        </text>

        <rect x="36" y="202" width="180" height="62" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.5" />
        <text x="126" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A345D">CNN + AdaptivePool(4×4)</text>
        <text x="126" y="245" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#15803D">64×4×4 = 1.024 → 128</text>

        <line x1="220" y1="233" x2="262" y2="233" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="268" y="202" width="205" height="62" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <text x="370" y="226" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#15803D">nn.Linear(128, 1)</text>
        <text x="370" y="246" textAnchor="middle" fontSize="10" fill="#166534" fontWeight="700">Sem ReLU/Sigmoid na saída!</text>

        <line x1="477" y1="233" x2="519" y2="233" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="525" y="202" width="200" height="62" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <text x="625" y="226" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#15803D">nn.MSELoss()</text>
        <text x="625" y="246" textAnchor="middle" fontSize="10" fill="#166534">Erro quadrático (ŷ − y)²</text>

        <line x1="729" y1="233" x2="765" y2="233" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrHead)" />

        <rect x="771" y="202" width="150" height="62" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.5" />
        <text x="846" y="225" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">Negócio (Anos)</text>
        <text x="846" y="246" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0A345D">MAE, RMSE, R²</text>

        {/* Bottom Reusable Preprocessing + Regression Target Cards */}
        <rect x="20" y="298" width="448" height="80" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="40" y="324" fontSize="11.5" fontWeight="800" fill="#15803D">
          ✅ Pré-processamento Reutilizado (Receita da Aula 07)
        </text>
        <text x="40" y="346" fontSize="10.5" fill="#334155">
          Mesmo pipeline padrão com torchvision.transforms sem dor de cabeça:
        </text>
        <text x="40" y="365" fontSize="10" fontFamily="Fira Code, monospace" fill="#166534">
          Resize(64×64) → RandomHorizontalFlip → ToTensor → Normalize
        </text>

        <rect x="492" y="298" width="448" height="80" rx="10" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="512" y="324" fontSize="11.5" fontWeight="800" fill="#0369A1">
          🎯 Cabeça Regressora &amp; Auditoria Visual
        </text>
        <text x="512" y="346" fontSize="10.5" fill="#334155">
          Saída linear contínua prevê a idade em anos sem cortar extremos.
        </text>
        <text x="512" y="365" fontSize="10" fontFamily="Fira Code, monospace" fill="#0A345D">
          MAE em anos + logs completos por experimento no TensorBoard!
        </text>
      </svg>

      <div className="visual-caption">
        Reaproveitamos exatamente o <code style={{ fontFamily: 'var(--font-mono)' }}>transforms</code> da Aula 07 e trocamos apenas a cabeça final para prever idade contínua.
      </div>
    </div>
  );
}
