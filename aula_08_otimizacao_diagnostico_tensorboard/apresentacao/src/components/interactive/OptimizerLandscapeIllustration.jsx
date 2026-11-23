import React from 'react';

export default function OptimizerLandscapeIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Dinâmica de Otimização</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Trajetórias na Superfície de Perda: SGD vs. Momentum vs. AdamW
          </h3>
        </div>
        <span className="badge-tag badge-green">AdamW = Padrão Moderno</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        <defs>
          <clipPath id="clipContourBox">
            <rect x="18" y="16" width="526" height="360" rx="11" />
          </clipPath>
        </defs>
        {/* Left: Ravine Contour Plot */}
        <rect x="16" y="14" width="530" height="364" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <text x="281" y="40" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0A345D">
          Curvas de Nível da Loss (Vale Estreito / Ravina)
        </text>

        {/* Contour ellipses centered at the minimum (345, 188) and clipped cleanly */}
        <g clipPath="url(#clipContourBox)">
          <g transform="translate(345, 188) rotate(-14)">
            <ellipse cx="0" cy="0" rx="220" ry="120" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="170" ry="86" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="115" ry="52" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="56" ry="25" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          </g>
        </g>

        {/* Global minimum star at exact center */}
        <circle cx="345" cy="188" r="8" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="315" y="142" width="76" height="20" rx="5" fill="#DCFCE7" stroke="#16A34A" />
        <text x="353" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Mínimo ★</text>

        {/* Start point */}
        <circle cx="96" cy="248" r="7" fill="#0A345D" />
        <text x="96" y="272" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0A345D">Início θ₀</text>

        {/* SGD Puro: heavy zig-zag */}
        <polyline
          fill="none"
          stroke="#D84315"
          strokeWidth="2.6"
          points="96,248 118,166 144,262 170,162 198,252 224,168 248,236 270,182"
        />
        <rect x="88" y="128" width="152" height="22" rx="6" fill="#FFF7ED" stroke="#FDBA74" />
        <text x="164" y="143" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#D84315">SGD Puro (Zigue-zague)</text>

        {/* Momentum: smoother wave */}
        <path
          d="M 96 248 Q 175 215, 225 224 T 315 196 L 341 189"
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.8"
          strokeDasharray="6 4"
        />
        <rect x="218" y="266" width="174" height="22" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="305" y="281" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#0369A1">SGD + Momentum (Inércia)</text>

        {/* AdamW: direct adaptive trajectory */}
        <path
          d="M 96 248 C 165 226, 255 204, 339 189"
          fill="none"
          stroke="#16A34A"
          strokeWidth="3.6"
        />
        <rect x="366" y="218" width="156" height="22" rx="6" fill="#F0FDF4" stroke="#86EFAC" />
        <text x="444" y="233" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#15803D">AdamW (Adaptativo Direto)</text>

        {/* Legend bottom inside plot */}
        <rect x="36" y="328" width="490" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <text x="281" y="350" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
          Sem curvatura compensada, o SGD oscila nas paredes; AdamW escala cada peso individualmente.
        </text>

        {/* Right: 3 Comparison Cards */}
        <rect x="564" y="14" width="380" height="112" rx="10" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2" />
        <text x="582" y="38" fontSize="12" fontWeight="800" fill="#C2410C">1. SGD Puro</text>
        <text x="582" y="59" fontSize="10.8" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          w ← w − η · ∇L
        </text>
        <text x="582" y="80" fontSize="10.5" fill="#334155">• Mesma taxa η para todos os parâmetros.</text>
        <text x="582" y="99" fontSize="10.5" fill="#334155">• Lento em vales estreitos (alta oscilação).</text>

        <rect x="564" y="140" width="380" height="112" rx="10" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
        <text x="582" y="164" fontSize="12" fontWeight="800" fill="#0369A1">2. SGD + Momentum (β = 0.9)</text>
        <text x="582" y="185" fontSize="10.8" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          v ← β·v + ∇L  |  w ← w − η·v
        </text>
        <text x="582" y="206" fontSize="10.5" fill="#334155">• Soma velocidade passada (inércia física).</text>
        <text x="582" y="225" fontSize="10.5" fill="#334155">• Cancela zigue-zague lateral e acelera no vale.</text>

        <rect x="564" y="266" width="380" height="112" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.2" />
        <text x="582" y="290" fontSize="12" fontWeight="800" fill="#15803D">3. AdamW (Momentos 1ª e 2ª Ordem)</text>
        <text x="582" y="311" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          w ← w − η·(m̂ / √v̂) − η·λ·w
        </text>
        <text x="582" y="332" fontSize="10.5" fill="#334155">• Passo individualizado por variância (v̂).</text>
        <text x="582" y="351" fontSize="10.5" fontWeight="700" fill="#15803D">• Weight Decay (λ·w) desacoplado do gradiente!</text>
      </svg>

      <div className="visual-caption">
        O AdamW corrige o Adam original aplicando a regularização L2 diretamente sobre os pesos, tornando-o o padrão em CNNs modernas.
      </div>
    </div>
  );
}
