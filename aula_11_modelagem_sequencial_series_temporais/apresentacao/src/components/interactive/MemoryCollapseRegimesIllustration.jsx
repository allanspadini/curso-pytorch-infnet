import React from 'react';
import MathView from '../MathView';

export default function MemoryCollapseRegimesIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Barreira Matemática</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Dilema de Potências Sucessivas: Amnésia Temporal vs. Explosão Numérica
          </h3>
        </div>
        <span className="badge-tag badge-cyan">Horizonte ~5 a 10 Passos</span>
      </div>

      <svg viewBox="0 0 980 385" style={{ width: '100%', height: 'auto', maxHeight: '415px', display: 'block', margin: '0 auto' }}>
        {/* LEFT CARD: VANISHING GRADIENTS */}
        <rect x="14" y="12" width="460" height="360" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="32" y="28" width="272" height="26" rx="13" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
        <text x="168" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">
          REGIME 1: FATOR EFETIVO &lt; 1 (VANISHING)
        </text>
        <text x="32" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Sinal Cai Exponencialmente: 0.7²⁰ = 0.0008
        </text>

        {/* Exponential Decay Plot */}
        <rect x="34" y="96" width="420" height="146" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
        <line x1="64" y1="214" x2="430" y2="214" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="64" y1="112" x2="64" y2="214" stroke="#94A3B8" strokeWidth="1.5" />
        <path
          d="M 68 118 Q 130 198, 220 210 L 424 213"
          fill="none"
          stroke="#0284C7"
          strokeWidth="3.2"
        />
        <circle cx="68" cy="118" r="5" fill="#0A345D" />
        <text x="82" y="122" fontSize="9.5" fontWeight="800" fill="#0A345D">Passo T (100%)</text>
        <circle cx="380" cy="213" r="5" fill="#EF4444" />
        <text x="360" y="200" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#DC2626">Passo 1 (~0.08%)</text>
        <text x="246" y="232" textAnchor="middle" fontSize="9.5" fill="#64748B">Passos retrocedidos no BPTT (T ➔ 1)</text>

        {/* Takeaways Left */}
        <rect x="34" y="256" width="420" height="98" rx="10" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
        <text x="50" y="280" fontSize="10.8" fontWeight="700" fill="#0A345D">• Derivada tanh&apos;(z) = 1 - tanh²(z) ≤ 1 acelera o encolhimento</text>
        <text x="50" y="303" fontSize="10.8" fontWeight="700" fill="#0369A1">• Pesos são atualizados apenas pelos últimos 5–10 instantes</text>
        <text x="50" y="326" fontSize="10.8" fontWeight="800" fill="#DC2626">• Solução estrutural (Aula 12): Rodovia aditiva LSTM / GRU!</text>

        {/* RIGHT CARD: EXPLODING GRADIENTS */}
        <rect x="506" y="12" width="460" height="360" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
        <rect x="524" y="28" width="278" height="26" rx="13" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
        <text x="663" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          REGIME 2: FATOR EFETIVO &gt; 1 (EXPLODING)
        </text>
        <text x="524" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Sinal Explode Exponencialmente: 1.4²⁰ = 836.7
        </text>

        {/* Exponential Explosion + Clipping Line Plot */}
        <rect x="526" y="96" width="420" height="146" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
        <line x1="556" y1="214" x2="922" y2="214" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="556" y1="112" x2="556" y2="214" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Unclipped exploding curve */}
        <path
          d="M 560 204 Q 710 198, 790 155 Q 830 128, 852 108"
          fill="none"
          stroke="#DC2626"
          strokeWidth="3"
        />
        <text x="858" y="116" fontSize="10" fontWeight="800" fill="#DC2626">Loss = NaN! 💥</text>

        {/* Clipping ceiling */}
        <line x1="556" y1="164" x2="920" y2="164" stroke="#16A34A" strokeWidth="2" strokeDasharray="6 3" />
        <text x="662" y="156" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#15803D">
          Teto: clip_grad_norm_(max=1.0)
        </text>
        <text x="738" y="232" textAnchor="middle" fontSize="9.5" fill="#64748B">Passos retrocedidos no BPTT (T ➔ 1)</text>

        {/* Takeaways Right */}
        <rect x="526" y="256" width="420" height="98" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="542" y="280" fontSize="10.8" fontWeight="700" fill="#9A3412">• Autovalores σ_max(W_hh) &gt; 1 arremessam pesos para longe</text>
        <text x="542" y="303" fontSize="10.8" fontWeight="800" fill="#15803D">• Remédio imediato no PyTorch: Gradient Clipping!</text>
        <text x="542" y="326" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }} className="visual-caption">
        <span>Estabilidade Assintótica (<MathView math="T - k \gg 1" />):</span>
        <MathView math="\left\| \prod_{j=k+1}^{T} W_{hh}^{\top}\,\mathrm{diag}(1-h_j^2) \right\| \longrightarrow 0 \;\; (\sigma_{\max} < 1) \quad \text{ou} \quad \infty \;\; (\sigma_{\max} > 1)" />
      </div>
    </div>
  );
}
