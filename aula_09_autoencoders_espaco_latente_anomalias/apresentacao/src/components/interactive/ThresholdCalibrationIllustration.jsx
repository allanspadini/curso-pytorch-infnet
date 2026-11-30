import React from 'react';
import MathView from '../MathView';

export default function ThresholdCalibrationIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Questão 4 do Estudo de Caso 2</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Regra Cega no Treino (μ + 2σ) vs. Calibração Clínica em Validação Mista
          </h3>
        </div>
        <span className="badge-tag badge-green">Recall 37% → ≥ 95%</span>
      </div>

      <svg viewBox="0 0 980 380" style={{ width: '100%', height: 'auto', maxHeight: '410px', display: 'block', margin: '0 auto' }}>
        {/* LEFT CARD: NAIVE MU + 2SIGMA */}
        <rect x="16" y="12" width="460" height="356" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2" />
        <rect x="34" y="28" width="236" height="26" rx="13" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.2" />
        <text x="152" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          ❌ ABORDAGEM INGÊNUA (CASO 2)
        </text>
        <text x="34" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          τ = μ_treino + 2σ_treino = 0.0325
        </text>

        {/* Mini Plot Naive */}
        <rect x="34" y="96" width="424" height="162" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.6" />
        <line x1="54" y1="234" x2="438" y2="234" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Train Normal Bell (smooth Gaussian) */}
        <path d="M 60 234 C 115 234, 140 128, 175 128 C 210 128, 235 234, 290 234 Z" fill="#BAE6FD" opacity="0.55" stroke="#0284C7" strokeWidth="2" />
        {/* Unseen Parasitized Bell (smooth Gaussian) */}
        <path d="M 145 234 C 195 234, 222 146, 255 146 C 288 146, 320 234, 395 234 Z" fill="#FECACA" opacity="0.65" stroke="#DC2626" strokeWidth="2" />

        {/* High Threshold Cutting above Anomaly Mean */}
        <line x1="282" y1="122" x2="282" y2="234" stroke="#C2410C" strokeWidth="3" strokeDasharray="5 3" />
        <text x="282" y="115" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C2410C">τ = 0.0325 &gt; μ_anom (0.0308)!</text>

        <rect x="302" y="128" width="142" height="58" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.5" />
        <text x="373" y="150" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B91C1C">Recall = 37%</text>
        <text x="373" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">63% perdidas (FN!)</text>

        {/* 3 Concrete Flaws */}
        <rect x="34" y="270" width="424" height="84" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.6" />
        <text x="50" y="292" fontSize="10.5" fontWeight="800" fill="#9A3412">1. Assume erro Gaussiano simétrico (MSE tem cauda longa).</text>
        <text x="50" y="314" fontSize="10.5" fontWeight="800" fill="#9A3412">2. Medido no treino (subestima erro em células novas).</text>
        <text x="50" y="336" fontSize="10.5" fontWeight="800" fill="#B91C1C">3. Ignora totalmente o custo clínico do Falso Negativo!</text>

        {/* RIGHT CARD: ROBUST VALIDATION ROC / PR */}
        <rect x="504" y="12" width="460" height="356" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
        <rect x="522" y="28" width="268" height="26" rx="13" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
        <text x="656" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          ✅ PROTOCOLO CLÍNICO ROBUSTO
        </text>
        <text x="522" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Curvas ROC / PR em Validação Rotulada
        </text>

        {/* ROC / PR Curve SVG Light Theme */}
        <rect x="522" y="96" width="424" height="162" rx="10" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.6" />

        {/* Mini ROC Box */}
        <rect x="542" y="112" width="184" height="128" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1="564" y1="220" x2="710" y2="220" stroke="#64748B" strokeWidth="1.4" />
        <line x1="564" y1="124" x2="564" y2="220" stroke="#64748B" strokeWidth="1.4" />
        <line x1="564" y1="220" x2="710" y2="124" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M 564 220 C 568 136, 606 128, 710 124" fill="none" stroke="#16A34A" strokeWidth="3" />
        {/* Target Recall >= 95% Operating Point */}
        <line x1="564" y1="134" x2="710" y2="134" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="3 3" />
        <circle cx="604" cy="134" r="6" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
        <text x="656" y="150" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">Meta: Recall ≥ 95%</text>
        <text x="636" y="234" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">FPR (1 − Especificidade)</text>

        {/* Pipeline Steps Right of ROC */}
        <rect x="740" y="112" width="190" height="38" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
        <text x="835" y="129" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#0369A1">1. Split Validação Misto</text>
        <text x="835" y="143" textAnchor="middle" fontSize="8.8" fill="#334155">Saudáveis + Parasitadas</text>

        <rect x="740" y="156" width="190" height="38" rx="8" fill="#FAF5FF" stroke="#D8B4FE" strokeWidth="1.4" />
        <text x="835" y="173" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#6B21A8">2. Varrer Limiares τ</text>
        <text x="835" y="187" textAnchor="middle" fontSize="8.8" fill="#334155">precision_recall_curve</text>

        <rect x="740" y="200" width="190" height="40" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.6" />
        <text x="835" y="217" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#15803D">3. Travar τ* p/ Teste Cego</text>
        <text x="835" y="232" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#166534">Garante Sensibilidade OMS</text>

        {/* Summary Box Right */}
        <rect x="522" y="270" width="424" height="84" rx="10" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.6" />
        <text x="538" y="293" fontSize="10.5" fontWeight="800" fill="#15803D">✓ Treino segue 100% não-supervisionado (só normais).</text>
        <text x="538" y="315" fontSize="10.5" fontWeight="800" fill="#15803D">✓ Poucas anomalias na validação bastam para calibrar τ*.</text>
        <text x="538" y="337" fontSize="10.5" fontWeight="800" fill="#0369A1">✓ Avaliar resultado final uma única vez no Teste isolado!</text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }} className="visual-caption">
        <span>Critério clínico:</span>
        <MathView math="\tau^* = \max \{\tau : \text{Recall}_{val}(\tau) \ge 0{,}95\}" />
        <span>— prioriza zero vazamento de pacientes infectados.</span>
      </div>
    </div>
  );
}
