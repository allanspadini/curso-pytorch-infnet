import React from 'react';
import MathView from '../MathView';

export default function SupervisedVsAutoencoderIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Mudança de Paradigma</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Rótulo Humano Externo vs. A Própria Imagem como Alvo
          </h3>
        </div>
        <span className="badge-tag badge-green">Zero Anotação Manual</span>
      </div>

      <svg viewBox="0 0 980 390" style={{ width: '100%', height: 'auto', maxHeight: '420px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="arrowOrg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#D84315" />
          </marker>
          <marker id="arrowGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
          <marker id="arrowCyn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
        </defs>

        {/* LEFT CARD: SUPERVISED */}
        <rect x="16" y="14" width="458" height="362" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
        <rect x="34" y="30" width="230" height="26" rx="13" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
        <text x="149" y="47" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          SUPERVISIONADO (AULAS 01 A 08)
        </text>
        <text x="34" y="82" fontSize="15" fontWeight="800" fill="#0A345D">
          Mapeamento Entrada → Rótulo (X → y)
        </text>

        {/* Input Image X */}
        <rect x="36" y="110" width="96" height="106" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        <circle cx="84" cy="154" r="24" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="84" cy="154" r="9" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.5" />
        <text x="84" y="200" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">Imagem X</text>

        <line x1="136" y1="162" x2="168" y2="162" stroke="#D84315" strokeWidth="2.4" markerEnd="url(#arrowOrg)" />

        {/* CNN Classifier */}
        <polygon points="174,116 280,136 280,188 174,208" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.8" />
        <text x="227" y="159" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9F1239">Rede f(X)</text>
        <text x="227" y="175" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#BE123C">CNN / MLP</text>

        <line x1="284" y1="162" x2="318" y2="162" stroke="#D84315" strokeWidth="2.4" markerEnd="url(#arrowOrg)" />

        {/* Predicted y_hat */}
        <rect x="324" y="128" width="128" height="68" rx="10" fill="#FFFFFF" stroke="#FB923C" strokeWidth="2" />
        <text x="388" y="155" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C2410C">Predição ŷ</text>
        <text x="388" y="175" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#334155">P(classe) = 0.91</text>

        {/* External Human Label Box */}
        <rect x="36" y="246" width="234" height="62" rx="10" fill="#FFFFFF" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="5 3" />
        <text x="153" y="272" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#B91C1C">
          ⚠️ Exige Rótulo Humano y
        </text>
        <text x="153" y="291" textAnchor="middle" fontSize="10" fill="#475569">
          Laudo médico / anotação manual cara
        </text>

        {/* Loss Box Left */}
        <rect x="292" y="246" width="160" height="62" rx="10" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.8" />
        <text x="372" y="272" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9A3412">Loss(ŷ, y)</text>
        <text x="372" y="291" textAnchor="middle" fontSize="10" fill="#7C2D12">Cega a defeitos inéditos</text>

        <line x1="270" y1="277" x2="288" y2="277" stroke="#D84315" strokeWidth="2" markerEnd="url(#arrowOrg)" />
        <line x1="388" y1="198" x2="388" y2="242" stroke="#D84315" strokeWidth="2" markerEnd="url(#arrowOrg)" />

        {/* Summary Pill Left */}
        <rect x="36" y="324" width="416" height="34" rx="8" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.5" />
        <text x="244" y="346" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9A3412">
          Gargalo operacional: milhões de imagens sem rótulo + anomalias raras
        </text>

        {/* RIGHT CARD: AUTOENCODER */}
        <rect x="506" y="14" width="458" height="362" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
        <rect x="524" y="30" width="265" height="26" rx="13" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.2" />
        <text x="656" y="47" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          AUTO-SUPERVISIONADO (AUTOENCODER)
        </text>
        <text x="524" y="82" fontSize="15" fontWeight="800" fill="#0A345D">
          Mapeamento Entrada → Reconstrução (X → X̂)
        </text>

        {/* Input Image X */}
        <rect x="524" y="110" width="88" height="106" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        <circle cx="568" cy="154" r="23" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="568" cy="154" r="9" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.5" />
        <text x="568" y="200" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D">Entrada X</text>

        {/* Hourglass Encoder -> Z -> Decoder */}
        <polygon points="622,114 692,140 692,184 622,210" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <text x="657" y="166" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">Encoder</text>

        <rect x="700" y="136" width="54" height="52" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
        <text x="727" y="159" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6B21A8">Z</text>
        <text x="727" y="175" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7E22CE">Latente</text>

        <polygon points="762,140 832,114 832,210 762,184" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
        <text x="797" y="166" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Decoder</text>

        {/* Reconstructed X_hat */}
        <rect x="844" y="110" width="98" height="106" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <circle cx="893" cy="154" r="23" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.5" />
        <circle cx="893" cy="154" r="9" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.5" />
        <text x="893" y="200" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">Saída X̂</text>

        {/* Self-supervision feedback loop X -> Loss <- X_hat */}
        <path d="M 568 218 L 568 277 L 642 277" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#arrowCyn)" />
        <path d="M 893 218 L 893 277 L 826 277" fill="none" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#arrowGrn)" />

        <rect x="648" y="246" width="174" height="62" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
        <text x="735" y="271" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">
          Alvo Gratuito: y = X
        </text>
        <text x="735" y="291" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#0A345D">
          L = ||X - X̂||² (MSE)
        </text>

        {/* Summary Pill Right */}
        <rect x="524" y="324" width="418" height="34" rx="8" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
        <text x="733" y="346" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">
          Aprende a estrutura dos dados normais comprimindo X em Z
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }} className="visual-caption">
        <span>Objetivo Auto-Supervisionado:</span>
        <MathView math="\min_{\theta, \phi} \; \mathcal{L}(X, \, g_{\phi}(f_{\theta}(X))) = \|X - \hat{X}\|_2^2" />
      </div>
    </div>
  );
}
