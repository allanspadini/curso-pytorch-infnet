import React from 'react';
import MathView from '../MathView';

export function AutoencoderTripartiteFunnel() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Geometria em Ampulheta</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Fluxo de Tensores: Compressão Espacial → Gargalo Latente → Reconstrução
          </h3>
        </div>
        <span className="badge-tag badge-cyan">Compressão 128 : 1</span>
      </div>

      {/* Main Hourglass SVG (100% Light Theme) */}
      <svg viewBox="0 0 980 330" style={{ width: '100%', height: 'auto', maxHeight: '360px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="triArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>

        {/* Zone Backgrounds */}
        <rect x="14" y="12" width="388" height="248" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
        <text x="208" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369A1">
          1. ENCODER f_θ(X) — COMPRESSÃO PROGRESSIVA
        </text>

        <rect x="416" y="12" width="148" height="248" rx="12" fill="#FAF5FF" stroke="#D8B4FE" strokeWidth="2" />
        <text x="490" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7E22CE">
          2. BOTTLENECK
        </text>

        <rect x="578" y="12" width="388" height="248" rx="12" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1.5" />
        <text x="772" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803D">
          3. DECODER g_φ(Z) — EXPANSÃO ESPACIAL
        </text>

        {/* Tensor 1: Input 1x64x64 */}
        <rect x="34" y="54" width="84" height="162" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
        <circle cx="76" cy="126" r="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
        <text x="76" y="131" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0A345D">X</text>
        <text x="76" y="190" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">1×64×64</text>
        <text x="76" y="206" textAnchor="middle" fontSize="9.5" fill="#475569">4.096 px</text>

        <line x1="122" y1="135" x2="152" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Tensor 2: Conv Block 1 -> 16x32x32 */}
        <rect x="158" y="72" width="90" height="126" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="203" y="122" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1E3A8A">Conv2d + ReLU</text>
        <text x="203" y="139" textAnchor="middle" fontSize="9.5" fill="#1D4ED8">+ MaxPool2d(2)</text>
        <text x="203" y="176" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#1E40AF">16×32×32</text>

        <line x1="252" y1="135" x2="282" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Tensor 3: Conv Block 2 -> 32x8x8 + Linear */}
        <rect x="288" y="88" width="98" height="94" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
        <text x="337" y="125" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0C4A6E">Conv2d + Pool</text>
        <text x="337" y="142" textAnchor="middle" fontSize="9.5" fill="#0369A1">+ Flatten/Linear</text>
        <text x="337" y="168" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">→ 32 dims</text>

        <line x1="390" y1="135" x2="430" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Bottleneck Z = 32 */}
        <rect x="436" y="96" width="108" height="78" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2.5" />
        <text x="490" y="124" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B21A8">Vetor Z</text>
        <text x="490" y="144" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="700" fill="#7E22CE">Dim(Z) = 32</text>
        <text x="490" y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#581C87">Essência Pura</text>
        <text x="490" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6B21A8">Dim(Z) ≪ Dim(X)</text>

        <line x1="548" y1="135" x2="588" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Tensor 4: Linear + Unflatten */}
        <rect x="594" y="88" width="98" height="94" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
        <text x="643" y="125" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#14532D">Linear + ReLU</text>
        <text x="643" y="142" textAnchor="middle" fontSize="9.5" fill="#15803D">+ Unflatten 2D</text>
        <text x="643" y="168" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#166534">32×8×8</text>

        <line x1="696" y1="135" x2="726" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Tensor 5: ConvTranspose2d */}
        <rect x="732" y="72" width="96" height="126" rx="8" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1.8" />
        <text x="780" y="122" textAnchor="middle" fontSize="10" fontWeight="800" fill="#14532D">ConvTranspose2d</text>
        <text x="780" y="139" textAnchor="middle" fontSize="9.5" fill="#15803D">stride=2 (×2 res)</text>
        <text x="780" y="176" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#166534">16×32×32</text>

        <line x1="832" y1="135" x2="858" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#triArr)" />

        {/* Tensor 6: Output 1x64x64 */}
        <rect x="862" y="54" width="88" height="162" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.2" />
        <circle cx="906" cy="126" r="24" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
        <text x="906" y="131" textAnchor="middle" fontSize="14" fontWeight="800" fill="#14532D">X̂</text>
        <text x="906" y="190" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">1×64×64</text>
        <text x="906" y="206" textAnchor="middle" fontSize="9.5" fill="#475569">Sigmoid [0,1]</text>

        {/* Bottom Formula Strip */}
        <rect x="14" y="274" width="952" height="46" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="235" y="302" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">
          Codificação: Z = Encoder(X)
        </text>
        <text x="495" y="302" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6B21A8">
          Taxa = 4.096 / 32 = 128× menor
        </text>
        <text x="770" y="302" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">
          Decodificação: X̂ = Decoder(Z)
        </text>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }} className="visual-caption">
        <span>Restrição obrigatória de gargalo:</span>
        <MathView math="\text{Dim}(Z) \ll \text{Dim}(X) \implies \text{força descarte de ruído e extração semântica}" />
      </div>
    </div>
  );
}

export default AutoencoderTripartiteFunnel;
