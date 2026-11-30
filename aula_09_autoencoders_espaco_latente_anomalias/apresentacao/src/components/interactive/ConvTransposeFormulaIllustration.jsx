import React from 'react';
import MathView from '../MathView';

export default function ConvTransposeFormulaIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Upsampling Aprendido</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Como o Decoder Dobra a Resolução com nn.ConvTranspose2d
          </h3>
        </div>
        <span className="badge-tag badge-cyan">Stride = 2 → Dobro de Pixels</span>
      </div>

      {/* KaTeX Formula Box (100% Light Theme) */}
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
        <div style={{ fontSize: '1.18rem', color: '#0A345D' }}>
          <MathView math="H_{out} = (H_{in} - 1) \times S - 2P + K" block />
        </div>
        <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '16px', fontSize: '0.83rem', color: '#334155', lineHeight: 1.45 }}>
          <div><strong>Exemplo exato (2×):</strong> <code style={{ fontFamily: 'var(--font-mono)', color: '#0369A1', fontWeight: 700 }}>ConvTranspose2d(32, 16, kernel_size=2, stride=2)</code></div>
          <div>Se <code style={{ fontFamily: 'var(--font-mono)' }}>H_in = 16, S = 2, P = 0, K = 2</code> ⇒ <strong style={{ color: '#15803D' }}>H_out = (16 - 1)×2 + 2 = 32</strong></div>
        </div>
      </div>

      {/* Matrix Expansion + Checkerboard Comparison SVG */}
      <svg viewBox="0 0 980 265" style={{ width: '100%', height: 'auto', maxHeight: '285px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="ctArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
        </defs>

        {/* Left Panel: Matrix Step-by-Step 2x2 -> 4x4 */}
        <rect x="14" y="10" width="606" height="245" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.6" />
        <text x="317" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          Mecânica Matricial: Mapa 2×2 → Mapa 4×4 (K=2, S=2)
        </text>

        {/* 2x2 Input */}
        <g transform="translate(46, 76)">
          <rect x="0" y="0" width="44" height="44" fill="#DBEAFE" stroke="#0284C7" strokeWidth="2" />
          <text x="22" y="27" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">a</text>
          <rect x="44" y="0" width="44" height="44" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="66" y="27" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">b</text>
          <rect x="0" y="44" width="44" height="44" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="22" y="71" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">c</text>
          <rect x="44" y="44" width="44" height="44" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
          <text x="66" y="71" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B21A8">d</text>
          <text x="44" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0A345D">Entrada 2×2</text>
        </g>

        <text x="166" y="125" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0284C7">⊗</text>

        {/* 2x2 Learnable Kernel W */}
        <g transform="translate(198, 76)">
          <rect x="0" y="0" width="88" height="88" rx="6" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2" />
          <line x1="44" y1="0" x2="44" y2="88" stroke="#D8B4FE" />
          <line x1="0" y1="44" x2="88" y2="44" stroke="#D8B4FE" />
          <text x="22" y="27" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#6B21A8">w₁₁</text>
          <text x="66" y="27" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#6B21A8">w₁₂</text>
          <text x="22" y="71" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#6B21A8">w₂₁</text>
          <text x="66" y="71" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#6B21A8">w₂₂</text>
          <text x="44" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6B21A8">Filtro Aprendido K=2</text>
        </g>

        <line x1="306" y1="120" x2="352" y2="120" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#ctArr)" />
        <text x="329" y="109" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">S = 2</text>

        {/* 4x4 Expanded Output */}
        <g transform="translate(370, 52)">
          <rect x="0" y="0" width="144" height="144" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.2" />
          {/* 4 quadrants colored softly */}
          <rect x="2" y="2" width="69" height="69" fill="#DBEAFE" opacity="0.7" />
          <rect x="73" y="2" width="69" height="69" fill="#BAE6FD" opacity="0.7" />
          <rect x="2" y="73" width="69" height="69" fill="#E0F2FE" opacity="0.7" />
          <rect x="73" y="73" width="69" height="69" fill="#F3E8FF" opacity="0.8" />
          {[36, 72, 108].map((pos) => (
            <g key={pos}>
              <line x1={pos} y1="0" x2={pos} y2="144" stroke="#86EFAC" strokeWidth="1.2" />
              <line x1="0" y1={pos} x2="144" y2={pos} stroke="#86EFAC" strokeWidth="1.2" />
            </g>
          ))}
          <text x="36" y="40" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">a · W</text>
          <text x="108" y="40" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">b · W</text>
          <text x="36" y="112" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">c · W</text>
          <text x="108" y="112" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6B21A8">d · W</text>
          <text x="72" y="166" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Saída 4×4 (2× Maior)</text>
        </g>

        {/* Right Panel: Engineering Tip (Checkerboard vs Upsample+Conv2d) */}
        <rect x="638" y="10" width="328" height="245" rx="12" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.6" />
        <text x="802" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">
          Boas Práticas Anti-Xadrez
        </text>

        <rect x="656" y="50" width="292" height="86" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
        <text x="670" y="72" fontSize="11" fontWeight="800" fill="#C2410C">⚠️ Kernel ímpar com Stride par (K=3, S=2)</text>
        <text x="670" y="92" fontSize="10" fill="#475569">Sobreposição desigual cria artefato visual</text>
        <text x="670" y="110" fontSize="10" fontWeight="700" fill="#9A3412">de tabuleiro de xadrez (checkerboard).</text>

        <rect x="656" y="148" width="292" height="92" rx="8" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.8" />
        <text x="670" y="170" fontSize="11" fontWeight="800" fill="#15803D">✅ Duas receitas limpas em PyTorch:</text>
        <text x="670" y="192" fontSize="10" fontFamily="Fira Code, monospace" fill="#0A345D">1) K divisível por S (K=2,S=2 ou K=4,S=2)</text>
        <text x="670" y="214" fontSize="10" fontFamily="Fira Code, monospace" fill="#15803D">2) nn.Upsample(scale=2) + nn.Conv2d</text>
      </svg>

      <div className="visual-caption">
        Cada pixel latente multiplica o filtro aprendido <code style={{ fontFamily: 'var(--font-mono)' }}>W</code> para reconstruir vizinhanças espaciais suaves.
      </div>
    </div>
  );
}
