import React from 'react';
import MathView from '../MathView';

export default function MLPTemporalBottleneckIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Limitação Estrutural</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Os Três Gargalos de Redes Densas (MLP) em Séries Temporais
          </h3>
        </div>
        <span className="badge-tag badge-purple">Sem Memória de Estado</span>
      </div>

      <svg viewBox="0 0 980 385" style={{ width: '100%', height: 'auto', maxHeight: '415px', display: 'block', margin: '0 auto' }}>
        {/* LEFT CARD: FIXED WINDOW & PARAMETER EXPLOSION */}
        <rect x="14" y="12" width="460" height="360" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
        <rect x="32" y="28" width="225" height="26" rx="13" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
        <text x="144" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          1. RIGIDEZ DIMENSIONAL
        </text>
        <text x="32" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Entrada Fixa nn.Linear(in_features=7, out=H)
        </text>

        {/* 7 Static Input Slots */}
        {[1, 2, 3, 4, 5, 6, 7].map((d, idx) => {
          const cx = 56 + idx * 54;
          return (
            <g key={d}>
              <rect x={cx - 20} y="102" width="40" height="36" rx="6" fill="#FFFFFF" stroke="#FB923C" strokeWidth="1.8" />
              <text x={cx} y="124" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9A3412">x_{d}</text>
              <line x1={cx} y1="138" x2="220" y2="208" stroke="#FDBA74" strokeWidth="1.5" />
              <text x={(cx + 220) / 2} y="168" textAnchor="middle" fontSize="8.5" fontFamily="Fira Code, monospace" fill="#C2410C">w_{d}</text>
            </g>
          );
        })}

        {/* Blocked 8th day */}
        <rect x="420" y="102" width="42" height="36" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="441" y="120" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B91C1C">x_8?</text>
        <text x="441" y="132" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#DC2626">ERRO</text>

        {/* Dense Hidden Node */}
        <rect x="136" y="208" width="168" height="46" rx="10" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
        <text x="220" y="229" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9A3412">Camada Densa Rígida</text>
        <text x="220" y="245" textAnchor="middle" fontSize="9.5" fill="#64748B">Pesos independentes por dia</text>

        {/* Key Consequences */}
        <rect x="32" y="274" width="424" height="80" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.6" />
        <text x="48" y="298" fontSize="11" fontWeight="700" fill="#9A3412">• Rejeita sequências de tamanho variável (L ≠ 7 quebra shape)</text>
        <text x="48" y="320" fontSize="11" fontWeight="700" fill="#9A3412">• Achatar (L × F) explode parâmetros em janelas longas</text>
        <text x="48" y="342" fontSize="11" fontWeight="700" fill="#9A3412">• Cada posição temporal aprende um peso isolado sem conexão</text>

        {/* RIGHT CARD: NO TEMPORAL INVARIANCE */}
        <rect x="506" y="12" width="460" height="360" rx="14" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="2" />
        <rect x="524" y="28" width="278" height="26" rx="13" fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="1.2" />
        <text x="663" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6D28D9">
          2. CEGUEIRA AO DESLOCAMENTO TEMPORAL
        </text>
        <text x="524" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Mesmo Padrão Deslocado ≠ Mesmos Pesos na MLP
        </text>

        {/* Series A: Spike at Day 2 */}
        <rect x="526" y="98" width="420" height="74" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="540" y="115" fontSize="10.5" fontWeight="800" fill="#0369A1">Série A (Pico em t=2):</text>
        <path d="M 545 158 L 625 125 L 685 156 L 735 158 L 790 157 L 845 158" fill="none" stroke="#0284C7" strokeWidth="2.6" />
        <circle cx="625" cy="125" r="5" fill="#0284C7" />
        <rect x="858" y="118" width="76" height="34" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
        <text x="896" y="139" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0369A1">Ativa w₂</text>

        {/* Series B: Identical Spike shifted to Day 5 */}
        <rect x="526" y="184" width="420" height="74" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="540" y="201" fontSize="10.5" fontWeight="800" fill="#7E22CE">Série B (Mesmo Pico em t=5):</text>
        <path d="M 545 244 L 605 244 L 665 243 L 725 244 L 785 211 L 845 243" fill="none" stroke="#9333EA" strokeWidth="2.6" />
        <circle cx="785" cy="211" r="5" fill="#9333EA" />
        <rect x="858" y="204" width="76" height="34" rx="6" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.4" />
        <text x="896" y="225" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill="#6B21A8">Ativa w₅?</text>

        {/* Solution Teaser Box */}
        <rect x="526" y="274" width="420" height="80" rx="10" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="736" y="298" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">
          💡 O Que Precisamos? Recorrência + Estado Oculto (h_t)
        </text>
        <text x="736" y="320" textAnchor="middle" fontSize="10.5" fill="#166534">
          1) Compartilhar os MESMOS pesos em todos os instantes t = 1 … T
        </text>
        <text x="736" y="340" textAnchor="middle" fontSize="10.5" fill="#166534">
          2) Transportar um vetor de memória contínua do passado ao presente
        </text>
      </svg>

      <div className="visual-caption">
        Assim como imagens exigiram filtros espaciais compartilhados (<code style={{ fontFamily: 'var(--font-mono)' }}>Conv2d</code>), sequências exigem pesos compartilhados no tempo (<code style={{ fontFamily: 'var(--font-mono)' }}>RNN</code>).
      </div>
    </div>
  );
}
