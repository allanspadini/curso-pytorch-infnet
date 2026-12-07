import React from 'react';
import MathView from '../MathView';

export default function Tensor3DPyTorchIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-purple">Padrão PyTorch</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Formato Tridimensional (Batch, Seq_Len, Features) &amp; Retornos de nn.RNN
          </h3>
        </div>
        <span className="badge-tag badge-cyan">batch_first=True Obrigatório</span>
      </div>

      <svg viewBox="0 0 980 385" style={{ width: '100%', height: 'auto', maxHeight: '415px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="t3dArrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="t3dArrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
          <marker id="t3dArrPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7E22CE" />
          </marker>
        </defs>

        {/* LEFT PANEL: 3D ISOMETRIC TENSOR CUBE */}
        <rect x="14" y="12" width="430" height="360" rx="14" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        <text x="229" y="38" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0A345D">
          Tensor de Entrada x.shape = (B, L, F)
        </text>

        {/* Isometric Stacked Slices representing Batch (B), Seq_Len (L), Features (F) */}
        {[2, 1, 0].map((sliceIdx) => {
          const dx = sliceIdx * 22;
          const dy = -sliceIdx * 18;
          return (
            <g key={sliceIdx} transform={`translate(${110 + dx}, ${126 + dy})`}>
              <rect x="0" y="0" width="180" height="128" rx="8" fill={sliceIdx === 0 ? '#FFFFFF' : '#DBEAFE'} stroke="#0284C7" strokeWidth="2" />
              {sliceIdx === 0 && (
                <>
                  {/* Grid lines for Seq_Len (rows) x Features (cols) */}
                  {[32, 64, 96].map((ry) => (
                    <line key={ry} x1="0" y1={ry} x2="180" y2={ry} stroke="#BAE6FD" strokeWidth="1.3" />
                  ))}
                  {[60, 120].map((cx) => (
                    <line key={cx} x1={cx} y1="0" x2={cx} y2="128" stroke="#BAE6FD" strokeWidth="1.3" />
                  ))}
                  <text x="90" y="21" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">t = 1  [f₁, f₂, …]</text>
                  <text x="90" y="53" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">t = 2  [f₁, f₂, …]</text>
                  <text x="90" y="85" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">⋮</text>
                  <text x="90" y="117" textAnchor="middle" fontSize="10" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0A345D">t = L  [f₁, f₂, …]</text>
                </>
              )}
            </g>
          );
        })}

        {/* Axis Dimension Annotations */}
        {/* Batch axis */}
        <line x1="296" y1="112" x2="334" y2="82" stroke="#7E22CE" strokeWidth="2.2" markerEnd="url(#t3dArrPurp)" />
        <text x="386" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6B21A8">Dim 0: Batch (B)</text>
        <text x="386" y="83" textAnchor="middle" fontSize="9.5" fill="#7E22CE">Ex: 32 janelas</text>

        {/* Seq_Len axis */}
        <line x1="88" y1="130" x2="88" y2="250" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#t3dArrBlue)" />
        <text x="54" y="190" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1" transform="rotate(-90, 54, 190)">Dim 1: Seq_Len (L)</text>

        {/* Features axis */}
        <line x1="112" y1="272" x2="286" y2="272" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#t3dArrGrn)" />
        <text x="200" y="290" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">Dim 2: Features (F)</text>

        {/* Unsqueeze Tip Box */}
        <rect x="30" y="308" width="398" height="50" rx="9" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
        <text x="229" y="328" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0A345D">
          Série Univariada (1 variável, ex: Passageiros): F = 1
        </text>
        <text x="229" y="347" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#0369A1">
          X_3d = X_2d.unsqueeze(-1)  # (32, 12) ➔ (32, 12, 1)
        </text>

        {/* RIGHT PANEL: nn.RNN MODULE & DUAL OUTPUTS */}
        <rect x="466" y="12" width="500" height="360" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <text x="716" y="38" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0A345D">
          Anatomia de Chamada: output, h_n = rnn(x)
        </text>

        {/* PyTorch Module Call Box */}
        <rect x="490" y="56" width="452" height="62" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        <text x="716" y="80" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          self.rnn = nn.RNN(input_size=1, hidden_size=32, batch_first=True)
        </text>
        <text x="716" y="102" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#0369A1">
          output, h_n = self.rnn(x)   # x: (32, 12, 1)
        </text>

        {/* Arrows down to the 2 outputs */}
        <line x1="600" y1="118" x2="600" y2="148" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#t3dArrBlue)" />
        <line x1="832" y1="118" x2="832" y2="148" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#t3dArrGrn)" />

        {/* Output 1: output (All Timesteps) */}
        <rect x="488" y="154" width="218" height="114" rx="10" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.8" />
        <text x="597" y="177" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1D4ED8">1) output</text>
        <text x="597" y="198" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0A345D">
          (B, L, H) = (32, 12, 32)
        </text>
        <text x="597" y="220" textAnchor="middle" fontSize="10" fill="#334155">
          Contém [h₁, h₂, …, h_L] de
        </text>
        <text x="597" y="236" textAnchor="middle" fontSize="10" fill="#334155">
          TODOS os passos temporais
        </text>
        <text x="597" y="256" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">
          Uso: Many-to-Many / Seq2Seq
        </text>

        {/* Output 2: h_n (Final Hidden State) */}
        <rect x="722" y="154" width="222" height="114" rx="10" fill="#F0FDF4" stroke="#4ADE80" strokeWidth="2" />
        <text x="833" y="177" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803D">2) h_n (ou output[:, -1, :])</text>
        <text x="833" y="198" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fontWeight="800" fill="#0A345D">
          (num_layers, B, H) = (1, 32, 32)
        </text>
        <text x="833" y="220" textAnchor="middle" fontSize="10" fill="#334155">
          Resumo final consolidado
        </text>
        <text x="833" y="236" textAnchor="middle" fontSize="10" fill="#334155">
          após ler o último instante t = L
        </text>
        <text x="833" y="256" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">
          Uso: Forecasting Many-to-One!
        </text>

        {/* Linear Head Connection */}
        <line x1="833" y1="268" x2="833" y2="298" stroke="#16A34A" strokeWidth="2.2" markerEnd="url(#t3dArrGrn)" />
        <rect x="490" y="304" width="452" height="54" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
        <text x="716" y="326" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532D">
          Cabeça de Previsão (Próximo Passo): y_hat = self.fc(output[:, -1, :])
        </text>
        <text x="716" y="346" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#166534">
          (32, 32) ──▶ nn.Linear(32, 1) ──▶ (32, 1)
        </text>
      </svg>

      <div className="visual-caption">
        Atenção: sem <code style={{ fontFamily: 'var(--font-mono)' }}>batch_first=True</code>, o PyTorch espera <code style={{ fontFamily: 'var(--font-mono)' }}>(Seq_Len, Batch, Features)</code> por padrão histórico!
      </div>
    </div>
  );
}
