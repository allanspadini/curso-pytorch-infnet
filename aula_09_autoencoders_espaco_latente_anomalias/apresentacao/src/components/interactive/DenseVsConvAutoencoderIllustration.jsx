import React from 'react';

export default function DenseVsConvAutoencoderIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Arquitetura Visual</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Estiramento 1D (MLP) vs. Preservação Topológica 2D (ConvAutoencoder)
          </h3>
        </div>
        <span className="badge-tag badge-green">12× Menos Parâmetros</span>
      </div>

      {/* Both architectures visible simultaneously for PDF export */}
      <svg viewBox="0 0 980 390" style={{ width: '100%', height: 'auto', maxHeight: '420px', display: 'block', margin: '0 auto' }}>
        {/* LEFT: DENSE AUTOENCODER */}
        <rect x="16" y="12" width="460" height="366" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
        <rect x="34" y="28" width="224" height="26" rx="13" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
        <text x="146" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">
          AUTOENCODER DENSO (MLP)
        </text>
        <text x="34" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          nn.Flatten() Destrói Vizinhança 2D
        </text>

        <rect x="34" y="96" width="424" height="176" rx="10" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.5" />

        {/* 2D Grid broken into 1D strip */}
        <g transform="translate(52, 126)">
          <rect x="0" y="0" width="64" height="64" rx="4" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
          <line x1="21" y1="0" x2="21" y2="64" stroke="#93C5FD" />
          <line x1="43" y1="0" x2="43" y2="64" stroke="#93C5FD" />
          <line x1="0" y1="21" x2="64" y2="21" stroke="#93C5FD" />
          <line x1="0" y1="43" x2="64" y2="43" stroke="#93C5FD" />
          <text x="32" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0A345D">28×28 (2D)</text>
        </g>

        <text x="142" y="162" textAnchor="middle" fontSize="11" fontWeight="800" fill="#D84315">Flatten ▶</text>

        {/* Tall 1D Vector */}
        <g transform="translate(174, 108)">
          <rect x="0" y="0" width="26" height="126" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.8" />
          {[14, 28, 42, 56, 70, 84, 98, 112].map((y) => (
            <line key={y} x1="0" y1={y} x2="26" y2={y} stroke="#FB923C" />
          ))}
          <text x="13" y="142" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#9A3412">784×1</text>
        </g>

        {/* Dense Web of Weights */}
        {[120, 145, 170, 195, 220].map((y1) =>
          [148, 170, 192].map((y2) => (
            <line key={`${y1}-${y2}`} x1="202" y1={y1} x2="266" y2={y2} stroke="#FDBA74" strokeWidth="1.1" />
          ))
        )}

        {/* Z */}
        <rect x="268" y="138" width="44" height="64" rx="6" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.8" />
        <text x="290" y="174" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6B21A8">Z=32</text>

        {[148, 170, 192].map((y1) =>
          [120, 145, 170, 195, 220].map((y2) => (
            <line key={`r-${y1}-${y2}`} x1="314" y1={y1} x2="366" y2={y2} stroke="#FDBA74" strokeWidth="1.1" />
          ))
        )}

        {/* Output 1D -> Unflatten */}
        <rect x="368" y="126" width="64" height="64" rx="4" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="400" y="162" textAnchor="middle" fontSize="10" fontWeight="800" fill="#C2410C">Borrado</text>
        <text x="400" y="208" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9A3412">Unflatten</text>

        {/* Metrics Pills Left */}
        <rect x="34" y="286" width="204" height="74" rx="8" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.5" />
        <text x="136" y="312" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">PARÂMETROS (MNIST)</text>
        <text x="136" y="338" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="Fira Code, monospace" fill="#C2410C">~550.000</text>

        <rect x="254" y="286" width="204" height="74" rx="8" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.5" />
        <text x="356" y="312" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">GEOMETRIA ESPACIAL</text>
        <text x="356" y="338" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#C2410C">Perdida no Vetor 1D</text>

        {/* RIGHT: CONV AUTOENCODER */}
        <rect x="504" y="12" width="460" height="366" rx="14" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
        <rect x="522" y="28" width="250" height="26" rx="13" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
        <text x="647" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
          CONVAUTOENCODER (PYTORCH)
        </text>
        <text x="522" y="78" fontSize="14.5" fontWeight="800" fill="#0A345D">
          Filtros 2D Compartilhados do Início ao Fim
        </text>

        <rect x="522" y="96" width="424" height="176" rx="10" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />

        {/* Input 2D */}
        <rect x="538" y="124" width="62" height="62" rx="5" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
        <rect x="546" y="132" width="20" height="20" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
        <text x="569" y="204" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">1×28×28</text>

        {/* Feature Maps Stack Encoder */}
        <g transform="translate(618, 132)">
          <rect x="8" y="-6" width="44" height="44" rx="4" fill="#BAE6FD" stroke="#0284C7" />
          <rect x="4" y="-2" width="44" height="44" rx="4" fill="#E0F2FE" stroke="#0284C7" />
          <rect x="0" y="2" width="44" height="44" rx="4" fill="#EFF6FF" stroke="#0369A1" strokeWidth="1.6" />
          <text x="24" y="64" textAnchor="middle" fontSize="9" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">Conv2d</text>
          <text x="24" y="76" textAnchor="middle" fontSize="8.5" fill="#475569">16×14×14</text>
        </g>

        {/* Compact Z */}
        <rect x="692" y="138" width="54" height="56" rx="8" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2" />
        <text x="719" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6B21A8">Z=32</text>
        <text x="719" y="180" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#7E22CE">Latente</text>

        {/* Feature Maps Stack Decoder */}
        <g transform="translate(766, 132)">
          <rect x="8" y="-6" width="44" height="44" rx="4" fill="#BBF7D0" stroke="#16A34A" />
          <rect x="4" y="-2" width="44" height="44" rx="4" fill="#DCFCE7" stroke="#16A34A" />
          <rect x="0" y="2" width="44" height="44" rx="4" fill="#F0FDF4" stroke="#15803D" strokeWidth="1.6" />
          <text x="26" y="64" textAnchor="middle" fontSize="8.8" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">ConvTransp</text>
          <text x="26" y="76" textAnchor="middle" fontSize="8.5" fill="#475569">16×14×14</text>
        </g>

        {/* Output 2D Crisp */}
        <rect x="858" y="124" width="66" height="62" rx="5" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2" />
        <text x="891" y="159" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">Nítida ✓</text>
        <text x="891" y="204" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#15803D">1×28×28</text>

        {/* Metrics Pills Right */}
        <rect x="522" y="286" width="204" height="74" rx="8" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="624" y="312" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">PARÂMETROS (MNIST)</text>
        <text x="624" y="338" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="Fira Code, monospace" fill="#15803D">~45.000</text>

        <rect x="742" y="286" width="204" height="74" rx="8" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="844" y="312" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">GEOMETRIA ESPACIAL</text>
        <text x="844" y="338" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#15803D">Bordas 2D Preservadas</text>
      </svg>

      <div className="visual-caption">
        Compartilhamento de filtros em <code style={{ fontFamily: 'var(--font-mono)' }}>nn.Conv2d</code> e <code style={{ fontFamily: 'var(--font-mono)' }}>nn.ConvTranspose2d</code> escala para imagens reais com alta nitidez.
      </div>
    </div>
  );
}
