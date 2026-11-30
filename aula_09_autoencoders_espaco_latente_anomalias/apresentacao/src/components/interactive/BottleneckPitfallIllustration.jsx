import React from 'react';
import MathView from '../MathView';

export default function BottleneckPitfallIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Auditoria Estudo de Caso 2</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Por que o CellAutoencoder Falhou? Expansão (2×) vs. Compressão Real (64×)
          </h3>
        </div>
        <span className="badge-tag badge-purple">Questões 1, 2 e 3 do EC2</span>
      </div>

      <svg viewBox="0 0 980 380" style={{ width: '100%', height: 'auto', maxHeight: '410px', display: 'block', margin: '0 auto' }}>
        {/* LEFT: BROKEN EC2 ARCHITECTURE (EXPANSION) */}
        <rect x="16" y="12" width="460" height="356" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2" />
        <rect x="34" y="28" width="248" height="26" rx="13" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.2" />
        <text x="158" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          ❌ PROJETO DEFEITUOSO (CASO 2)
        </text>
        <text x="34" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Falso Gargalo: Expansão de Capacidade (2×)
        </text>

        {/* Reverse Diamond / Expansion SVG */}
        <rect x="34" y="96" width="424" height="156" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.6" />
        {/* Input */}
        <rect x="52" y="132" width="66" height="84" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="85" y="168" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0A345D">Input X</text>
        <text x="85" y="184" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#0369A1">1×64×64</text>
        <text x="85" y="200" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0A345D">4.096</text>

        {/* Expanding Encoder */}
        <polygon points="126,134 190,108 190,240 126,214" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.5" />
        <text x="158" y="178" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">Expande!</text>

        {/* Overcomplete Bottleneck 32x16x16 = 8192 */}
        <rect x="198" y="104" width="96" height="140" rx="8" fill="#FFEDD5" stroke="#D84315" strokeWidth="2.4" />
        <text x="246" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B91C1C">Saída Encoder</text>
        <text x="246" y="164" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#9A3412">32×16×16</text>
        <text x="246" y="190" textAnchor="middle" fontSize="14" fontWeight="800" fill="#C2410C">= 8.192</text>
        <text x="246" y="212" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">Dim(Z) = 2 · Dim(X)</text>

        {/* Decoder */}
        <polygon points="302,108 366,134 366,214 302,240" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.5" />
        <text x="334" y="178" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">Cópia</text>

        {/* Output */}
        <rect x="374" y="132" width="66" height="84" rx="6" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.8" />
        <text x="407" y="168" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9A3412">Saída X̂</text>
        <text x="407" y="184" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#C2410C">1×64×64</text>
        <text x="407" y="200" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">Idêntica</text>

        {/* Consequence Metrics EC2 */}
        <rect x="34" y="266" width="424" height="86" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.6" />
        <text x="50" y="290" fontSize="11" fontWeight="800" fill="#B91C1C">
          Efeito Identidade: reconstrói até o parasita!
        </text>
        <text x="50" y="312" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#334155">
          MSE Normais: 0.0261   |   MSE Parasitadas: 0.0308
        </text>
        <text x="50" y="334" fontSize="10.5" fontWeight="700" fill="#C2410C">
          Quase sem separação → Recall despenca para 0.37
        </text>

        {/* RIGHT: REVISED ARCHITECTURE (REAL BOTTLENECK) */}
        <rect x="504" y="12" width="460" height="356" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
        <rect x="522" y="28" width="248" height="26" rx="13" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
        <text x="646" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          ✅ ARQUITETURA CORRIGIDA
        </text>
        <text x="522" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Gargalo Real: Compressão de 64× a 128×
        </text>

        {/* True Hourglass SVG */}
        <rect x="522" y="96" width="424" height="156" rx="10" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.6" />
        {/* Input */}
        <rect x="540" y="116" width="66" height="116" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="573" y="164" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0A345D">Input X</text>
        <text x="573" y="182" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#0369A1">1×64×64</text>
        <text x="573" y="200" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0A345D">4.096</text>

        {/* Narrowing Encoder */}
        <polygon points="614,118 682,150 682,198 614,230" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.5" />
        <text x="648" y="178" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">Comprime</text>

        {/* True Compact Bottleneck Z = 64 */}
        <rect x="690" y="144" width="88" height="60" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.4" />
        <text x="734" y="168" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">Z = 64</text>
        <text x="734" y="185" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#166534">Linear(512,64)</text>
        <text x="734" y="224" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">Taxa 64 : 1</text>

        {/* Expanding Decoder */}
        <polygon points="786,150 854,118 854,230 786,198" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <text x="820" y="178" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">Reconstrói</text>

        {/* Output */}
        <rect x="862" y="116" width="66" height="116" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.8" />
        <text x="895" y="164" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Saída X̂</text>
        <text x="895" y="182" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#166534">1×64×64</text>
        <text x="895" y="200" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">Filtrada</text>

        {/* Consequence Metrics Revised */}
        <rect x="522" y="266" width="424" height="86" rx="10" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.6" />
        <text x="538" y="290" fontSize="11" fontWeight="800" fill="#15803D">
          Solução: +1 Bloco Conv/Pool (8×8 → 4×4) + Camada Linear
        </text>
        <text x="538" y="312" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#334155">
          Z ∈ [32, 64] (1,5% dos pixels de entrada)
        </text>
        <text x="538" y="334" fontSize="10.5" fontWeight="700" fill="#15803D">
          Bloqueia anomalias → salto expressivo no MSE das parasitadas!
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }} className="visual-caption">
        <span>Diagnóstico Caso 2:</span>
        <MathView math="\frac{\text{Dim}(Z)}{\text{Dim}(X)} = \frac{32 \times 16 \times 16}{1 \times 64 \times 64} = \frac{8.192}{4.096} = 2{,}0\times \; (\text{expansão em vez de gargalo!})" />
      </div>
    </div>
  );
}
