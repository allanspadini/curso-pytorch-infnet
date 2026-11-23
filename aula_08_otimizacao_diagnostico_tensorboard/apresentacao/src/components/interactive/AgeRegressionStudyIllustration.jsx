import React from 'react';

export default function AgeRegressionStudyIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Kaggle • Visão Computacional</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Dataset UTKFace (Kaggle): Estimativa Contínua de Idade por Imagem Facial
          </h3>
        </div>
        <span className="badge-tag badge-green">23.708 Rostos RGB • Idades 1–116 anos</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        <defs>
          <marker id="arrAge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
          </marker>
        </defs>

        {/* Left: Face Image Inputs */}
        <rect x="16" y="16" width="248" height="230" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
        <text x="140" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          1. Rostos Alinhados (RGB)
        </text>

        {/* Three illustrative face profiles */}
        <g transform="translate(34, 58)">
          <rect width="48" height="48" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="19" cy="21" r="2" fill="#0A345D" />
          <circle cx="29" cy="21" r="2" fill="#0A345D" />
          <path d="M 19 29 Q 24 33, 29 29" fill="none" stroke="#0A345D" strokeWidth="1.5" />
          <text x="62" y="21" fontSize="11" fontWeight="700" fill="#334155">Infância</text>
          <text x="62" y="38" fontSize="10.2" fontFamily="Fira Code, monospace" fill="#0284C7" fontWeight="700">6_1_0_*.jpg → 6 anos</text>
        </g>

        <g transform="translate(34, 118)">
          <rect width="48" height="48" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="24" cy="25" r="14" fill="#FCD34D" stroke="#B45309" strokeWidth="1.5" />
          <path d="M 10 18 Q 24 6, 38 18" fill="#0A345D" />
          <circle cx="19" cy="23" r="2" fill="#0A345D" />
          <circle cx="29" cy="23" r="2" fill="#0A345D" />
          <line x1="19" y1="31" x2="29" y2="31" stroke="#0A345D" strokeWidth="1.5" />
          <text x="62" y="21" fontSize="11" fontWeight="700" fill="#334155">Vida Adulta</text>
          <text x="62" y="38" fontSize="10.2" fontFamily="Fira Code, monospace" fill="#15803D" fontWeight="700">32_0_2_*.jpg → 32 anos</text>
        </g>

        <g transform="translate(34, 178)">
          <rect width="48" height="48" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.5" />
          <circle cx="24" cy="25" r="14" fill="#FDE68A" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M 10 18 Q 24 7, 38 18" fill="#E2E8F0" />
          <circle cx="19" cy="23" r="2" fill="#0A345D" />
          <circle cx="29" cy="23" r="2" fill="#0A345D" />
          <path d="M 18 32 Q 24 29, 30 32" fill="none" stroke="#64748B" strokeWidth="1.5" />
          <text x="62" y="21" fontSize="11" fontWeight="700" fill="#334155">Terceira Idade</text>
          <text x="62" y="38" fontSize="10.2" fontFamily="Fira Code, monospace" fill="#C2410C" fontWeight="700">74_1_0_*.jpg → 74 anos</text>
        </g>

        {/* Arrow 1 -> 2 */}
        <line x1="268" y1="131" x2="306" y2="131" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrAge)" />

        {/* Center: AgeCNN */}
        <rect x="312" y="16" width="275" height="230" rx="12" fill="#F8FAFC" stroke="#0A345D" strokeWidth="2" />
        <text x="449" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          2. AgeCNN (PyTorch)
        </text>
        <rect x="332" y="58" width="235" height="36" rx="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        <text x="449" y="81" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">
          Tensor (N, 3, 64, 64)
        </text>

        <line x1="449" y1="96" x2="449" y2="112" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrAge)" />

        <rect x="332" y="116" width="235" height="44" rx="7" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
        <text x="449" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6B21A8">
          3× (Conv2d + BatchNorm2d + ReLU + Pool)
        </text>
        <text x="449" y="151" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#7E22CE">
          + AdaptiveAvgPool2d(4×4)
        </text>

        <line x1="449" y1="162" x2="449" y2="178" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrAge)" />

        <rect x="332" y="182" width="235" height="46" rx="7" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <text x="449" y="202" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          Cabeça Regressora (Sem Softmax)
        </text>
        <text x="449" y="218" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#166534">
          Linear(128, 1) → Idade (Anos)
        </text>

        {/* Arrow 2 -> 3 */}
        <line x1="591" y1="131" x2="628" y2="131" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrAge)" />

        {/* Right: Business Value */}
        <rect x="634" y="16" width="310" height="230" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2" />
        <text x="789" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">
          3. Aplicações &amp; Foco da Aula
        </text>

        <rect x="652" y="60" width="274" height="52" rx="8" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
        <text x="789" y="81" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#0A345D">
          KYC, Verificação Etária &amp; Varejo
        </text>
        <text x="789" y="99" textAnchor="middle" fontSize="10.2" fill="#475569">
          Estima idade contínua direto da foto facial
        </text>

        <rect x="652" y="122" width="274" height="48" rx="8" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
        <text x="789" y="143" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">
          Alvo Contínuo: idade (anos)
        </text>
        <text x="789" y="160" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fill="#15803D">
          min=1 | média=33.3 | max=116 anos
        </text>

        <rect x="652" y="180" width="274" height="48" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.5" />
        <text x="789" y="201" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
          Foco Principal: TensorBoard
        </text>
        <text x="789" y="218" textAnchor="middle" fontSize="10" fill="#1E293B">
          Auditoria visual de treino, grafo e runs!
        </text>

        {/* Bottom Strip: Simple Kaggle Pipeline */}
        <rect x="16" y="264" width="928" height="114" rx="12" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
        <text x="34" y="290" fontSize="12" fontWeight="800" fill="#0A345D">
          PIPELINE LIMPO DO KAGGLE (SEM PRÉ-PROCESSAMENTO COMPLEXO):
        </text>

        {[
          { label: '1. kagglehub.dataset_download', sub: 'Download em 1 linha sem API key', bg: '#E0F2FE', border: '#0284C7', text: '#0369A1' },
          { label: '2. nome.split("_")[0]', sub: 'Idade extraída direto do nome .jpg', bg: '#F3E8FF', border: '#9333EA', text: '#6B21A8' },
          { label: '3. torchvision.transforms', sub: 'Mesma receita da Aula 07 (64×64)', bg: '#DCFCE7', border: '#16A34A', text: '#15803D' },
          { label: '4. Split 70% / 15% / 15%', sub: 'Pessoas independentes (i.i.d.)', bg: '#FFEDD5', border: '#F97316', text: '#C2410C' }
        ].map((step, i) => (
          <g key={step.label} transform={`translate(${34 + i * 226}, 304)`}>
            <rect width="214" height="58" rx="8" fill={step.bg} stroke={step.border} strokeWidth="1.5" />
            <text x="107" y="24" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill={step.text}>
              {step.label}
            </text>
            <text x="107" y="44" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#334155">
              {step.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="visual-caption">
        Rostos já recortados (<code style={{ fontFamily: 'var(--font-mono)' }}>200×200 RGB</code>) e rótulo no nome do arquivo eliminam burocracia e liberam a aula para o TensorBoard.
      </div>
    </div>
  );
}
