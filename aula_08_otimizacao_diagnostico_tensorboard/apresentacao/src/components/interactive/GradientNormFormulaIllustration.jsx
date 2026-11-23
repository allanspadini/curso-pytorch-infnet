import React from 'react';
import MathView from '../MathView';

export default function GradientNormFormulaIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Diagnóstico Numérico</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Termômetro da Norma Euclidiana dos Gradientes
          </h3>
        </div>
        <span className="badge-tag badge-cyan">Monitoramento por Época</span>
      </div>

      {/* KaTeX Formula Box (Light Theme) */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderLeft: '6px solid #0284C7',
        borderRadius: '10px',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '16px'
      }}>
        <div style={{ fontSize: '1.22rem', color: '#0A345D' }}>
          <MathView math="\|\nabla_{\theta} L\|_2 = \sqrt{\sum_{p \in \theta} \sum_i \left(\frac{\partial L}{\partial p_i}\right)^2}" block />
        </div>
        <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '16px', fontSize: '0.84rem', color: '#334155', lineHeight: 1.45 }}>
          <div><strong>O que mede?</strong> Comprimento total do passo combinado de todas as camadas.</div>
          <div><strong>Em PyTorch:</strong> <code style={{ fontFamily: 'var(--font-mono)', color: '#0369A1', fontWeight: 700 }}>sum(p.grad.norm(2).item()**2)**0.5</code></div>
        </div>
      </div>

      {/* Thermometer & Zones SVG */}
      <svg viewBox="0 0 960 270" style={{ width: '100%', height: 'auto', maxHeight: '290px', display: 'block', margin: '0 auto' }}>
        {/* Scale bar background */}
        <text x="480" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          Faixas de Diagnóstico do Termômetro ||∇L||₂
        </text>

        {/* Zone 1: Vanishing */}
        <rect x="30" y="46" width="280" height="44" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
        <text x="170" y="73" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6B21A8">
          VANISHING (&lt; 10⁻⁴)
        </text>

        {/* Zone 2: Healthy */}
        <rect x="326" y="46" width="308" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
        <text x="480" y="73" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#15803D">
          FAIXA SAUDÁVEL (0.1 a 3.0)
        </text>

        {/* Zone 3: Exploding */}
        <rect x="650" y="46" width="280" height="44" rx="8" fill="#FFEDD5" stroke="#D84315" strokeWidth="2" />
        <text x="790" y="73" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#C2410C">
          EXPLODING (&gt; 10.0)
        </text>

        {/* Detailed explanation cards */}
        <rect x="30" y="106" width="280" height="148" rx="10" fill="#FFFFFF" stroke="#D8B4FE" strokeWidth="1.8" />
        <text x="48" y="130" fontSize="11.5" fontWeight="800" fill="#6B21A8">Sintoma: Rede Congelada</text>
        <text x="48" y="152" fontSize="10.5" fill="#334155">• Derivadas somem rumo à Conv1.</text>
        <text x="48" y="172" fontSize="10.5" fill="#334155">• Loss estaciona logo no início.</text>
        <rect x="46" y="190" width="248" height="48" rx="6" fill="#FAF5FF" />
        <text x="170" y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#6B21A8">Solução: ReLU + Kaiming Init</text>
        <text x="170" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#6B21A8">+ BatchNorm2d</text>

        <rect x="326" y="106" width="308" height="148" rx="10" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="2" />
        <text x="344" y="130" fontSize="11.5" fontWeight="800" fill="#15803D">Sintoma: Convergência Estável</text>
        <text x="344" y="152" fontSize="10.5" fill="#334155">• Todas as camadas recebem sinal útil.</text>
        <text x="344" y="172" fontSize="10.5" fill="#334155">• MAE em anos cai de forma suave.</text>
        <rect x="342" y="190" width="276" height="48" rx="6" fill="#F0FDF4" />
        <text x="480" y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#15803D">Ação: Manter AdamW + Scheduler</text>
        <text x="480" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#15803D">e logar no TensorBoard</text>

        <rect x="650" y="106" width="280" height="148" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.8" />
        <text x="668" y="130" fontSize="11.5" fontWeight="800" fill="#C2410C">Sintoma: Spikes e Risco de NaN</text>
        <text x="668" y="152" fontSize="10.5" fill="#334155">• Lote anômalo catapulta os pesos.</text>
        <text x="668" y="172" fontSize="10.5" fill="#334155">• Perda dispara ou vira NaN.</text>
        <rect x="666" y="190" width="248" height="48" rx="6" fill="#FFF7ED" />
        <text x="790" y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#C2410C">Solução: clip_grad_norm_(1.0)</text>
        <text x="790" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#C2410C">+ Reduzir Learning Rate</text>
      </svg>

      <div className="visual-caption">
        Inspecionar <code style={{ fontFamily: 'var(--font-mono)' }}>||∇L||₂</code> antes de <code style={{ fontFamily: 'var(--font-mono)' }}>optimizer.step()</code> detecta instabilidades antes que o modelo quebre.
      </div>
    </div>
  );
}
