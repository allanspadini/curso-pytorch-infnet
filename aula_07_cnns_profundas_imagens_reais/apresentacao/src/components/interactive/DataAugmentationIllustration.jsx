import React from 'react';

export default function DataAugmentationIllustration() {
  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Generalização</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Data Augmentation: Treino (Estocástico) vs. Validação & Teste (Determinístico)
          </h3>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '10px 14px' }}>
        <svg viewBox="0 0 880 315" style={{ width: '100%', height: 'auto', maxHeight: '330px', display: 'block' }}>
          <defs>
            <marker id="arrowAug" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
            </marker>
          </defs>

          {/* Left Box: Train (Augmentation Active) */}
          <rect x="20" y="16" width="410" height="284" rx="12" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          <rect x="36" y="28" width="210" height="24" rx="12" fill="#DCFCE7" />
          <text x="141" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
            MODO TREINO (ESTOCÁSTICO)
          </text>

          {/* Original Patch */}
          <g transform="translate(46, 95)">
            <rect width="84" height="84" rx="8" fill="#BBF7D0" stroke="#15803D" strokeWidth="2" />
            <path d="M 10 70 Q 42 20 74 30" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
            <circle cx="26" cy="28" r="10" fill="#16A34A" />
            <circle cx="60" cy="62" r="12" fill="#15803D" />
            <text x="42" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A345D">Original (River)</text>
          </g>

          <line x1="142" y1="137" x2="184" y2="85" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowAug)" />
          <line x1="142" y1="137" x2="184" y2="188" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowAug)" />

          {/* Augmented 1: Horizontal Flip */}
          <g transform="translate(195, 52)">
            <rect width="78" height="78" rx="8" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
            <path d="M 68 65 Q 38 18 10 28" fill="none" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="54" cy="26" r="9" fill="#16A34A" />
            <circle cx="22" cy="58" r="10" fill="#15803D" />
            <text x="145" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">HorizontalFlip</text>
            <text x="145" y="52" textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="700">Rótulo: River ✓</text>
          </g>

          {/* Augmented 2: Rotation */}
          <g transform="translate(195, 152)">
            <rect width="78" height="78" rx="8" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" transform="rotate(-10 39 39)" />
            <path d="M 15 15 Q 50 40 62 66" fill="none" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="54" cy="24" r="9" fill="#16A34A" />
            <circle cx="24" cy="56" r="10" fill="#15803D" />
            <text x="145" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">RandomRotation</text>
            <text x="145" y="52" textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="700">Rótulo: River ✓</text>
          </g>

          <text x="225" y="278" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">
            Variações aleatórias a cada época evitam memorização!
          </text>

          {/* Right Box: Val & Test (Deterministic) */}
          <rect x="450" y="16" width="410" height="284" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="466" y="28" width="250" height="24" rx="12" fill="#E0F2FE" />
          <text x="591" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
            VALIDAÇÃO & TESTE (DETERMINÍSTICO)
          </text>

          <g transform="translate(490, 95)">
            <rect width="84" height="84" rx="8" fill="#BBF7D0" stroke="#0369A1" strokeWidth="2" />
            <path d="M 10 70 Q 42 20 74 30" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
            <circle cx="26" cy="28" r="10" fill="#16A34A" />
            <circle cx="60" cy="62" r="12" fill="#15803D" />
            <text x="42" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A345D">Imagem Pura</text>
          </g>

          <line x1="590" y1="137" x2="650" y2="137" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowAug)" />

          <g transform="translate(662, 95)">
            <rect width="160" height="84" rx="10" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
            <text x="80" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">Apenas:</text>
            <text x="80" y="54" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fill="#0369A1">ToTensor()</text>
            <text x="80" y="70" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fill="#0369A1">Normalize(μ, σ)</text>
          </g>

          <text x="655" y="278" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">
            Sem aleatoriedade: avaliação 100% reproduzível!
          </text>
        </svg>
      </div>
    </div>
  );
}
