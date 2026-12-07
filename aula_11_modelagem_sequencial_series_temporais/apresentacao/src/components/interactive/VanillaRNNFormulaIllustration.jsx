import React from 'react';
import MathView from '../MathView';

export default function VanillaRNNFormulaIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Célula Recorrente Básica</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Fusão entre Nova Observação (x_t) e Memória Anterior (h_&#123;t-1&#125;)
          </h3>
        </div>
        <span className="badge-tag badge-purple">nn.RNN (Ativação tanh)</span>
      </div>

      {/* KaTeX Core Formula */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderLeft: '6px solid #0284C7',
        borderRadius: '10px',
        padding: '8px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '16px'
      }}>
        <div style={{ fontSize: '1.14rem', color: '#0A345D' }}>
          <MathView math="h_t = \tanh\!\left(W_{ih}\,x_t + b_{ih} + W_{hh}\,h_{t-1} + b_{hh}\right), \qquad \hat{y}_t = W_{hy}\,h_t + b_y" block />
        </div>
      </div>

      {/* SVG Cell Anatomy */}
      <svg viewBox="0 0 980 278" style={{ width: '100%', height: 'auto', maxHeight: '300px', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id="vrArrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
          <marker id="vrArrPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7E22CE" />
          </marker>
          <marker id="vrArrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
          </marker>
        </defs>

        {/* Outer Cell Enclosure */}
        <rect x="210" y="20" width="490" height="238" rx="18" fill="#EFF6FF" stroke="#38BDF8" strokeWidth="2.2" />
        <text x="455" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          INTERIOR DA CÉLULA nn.RNN NO INSTANTE t
        </text>

        {/* Previous Hidden State h_{t-1} (Left Purple) */}
        <rect x="24" y="68" width="114" height="58" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
        <text x="81" y="94" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B21A8">h_{'{t-1}'}</text>
        <text x="81" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7E22CE">Memória Passada</text>

        <line x1="138" y1="97" x2="236" y2="97" stroke="#7E22CE" strokeWidth="2.4" markerEnd="url(#vrArrPurp)" />

        {/* W_hh Matrix Box */}
        <rect x="242" y="72" width="104" height="50" rx="8" fill="#FFFFFF" stroke="#9333EA" strokeWidth="1.8" />
        <text x="294" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6B21A8">× W_hh</text>
        <text x="294" y="111" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#7E22CE">(H × H)</text>

        {/* Current Input x_t (Bottom-Left Cyan) */}
        <rect x="24" y="168" width="114" height="58" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x="81" y="194" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">x_t</text>
        <text x="81" y="212" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">Entrada Atual</text>

        <line x1="138" y1="197" x2="236" y2="197" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#vrArrBlue)" />

        {/* W_ih Matrix Box */}
        <rect x="242" y="172" width="104" height="50" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="294" y="195" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">× W_ih</text>
        <text x="294" y="211" textAnchor="middle" fontSize="9.5" fontFamily="Fira Code, monospace" fill="#0284C7">(H × F)</text>

        {/* Arrows into Summation Node */}
        <path d="M 346 97 L 404 136" fill="none" stroke="#7E22CE" strokeWidth="2.2" markerEnd="url(#vrArrPurp)" />
        <path d="M 346 197 L 404 158" fill="none" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#vrArrBlue)" />

        {/* Summation + Bias Circle */}
        <circle cx="434" cy="147" r="28" fill="#FFFFFF" stroke="#0A345D" strokeWidth="2.2" />
        <text x="434" y="146" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0A345D">Σ</text>
        <text x="434" y="161" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">+ b</text>

        <line x1="462" y1="147" x2="508" y2="147" stroke="#0284C7" strokeWidth="2.4" markerEnd="url(#vrArrBlue)" />

        {/* Tanh Activation Card with Curve */}
        <rect x="514" y="96" width="154" height="102" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
        <text x="591" y="116" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0A345D">tanh(z) ∈ [-1, +1]</text>
        {/* Mini tanh plot */}
        <line x1="536" y1="152" x2="646" y2="152" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="591" y1="126" x2="591" y2="178" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d="M 538 174 C 572 174, 578 152, 591 152 C 604 152, 610 130, 644 130" fill="none" stroke="#0284C7" strokeWidth="2.8" />
        <text x="534" y="176" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#64748B">-1</text>
        <text x="648" y="133" textAnchor="start" fontSize="8.5" fontWeight="700" fill="#64748B">+1</text>
        <text x="591" y="191" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0369A1">Estabiliza amplitude</text>

        {/* Output h_t splitting to h_{t} (next step) and y_hat_t (prediction head) */}
        <line x1="668" y1="147" x2="736" y2="147" stroke="#7E22CE" strokeWidth="2.6" markerEnd="url(#vrArrPurp)" />

        {/* New Hidden State h_t */}
        <rect x="744" y="118" width="108" height="58" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2.2" />
        <text x="798" y="144" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#6B21A8">h_t</text>
        <text x="798" y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7E22CE">Nova Memória</text>

        {/* Arrow forward to t+1 */}
        <line x1="852" y1="147" x2="948" y2="147" stroke="#7E22CE" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#vrArrPurp)" />
        <text x="904" y="137" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6B21A8">Para t+1</text>

        {/* Branch upward to Linear Prediction Head */}
        <line x1="798" y1="118" x2="798" y2="78" stroke="#16A34A" strokeWidth="2.4" markerEnd="url(#vrArrGrn)" />
        <rect x="728" y="18" width="228" height="54" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
        <text x="842" y="41" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#14532D">Predição: ŷ_t = Linear(h_t)</text>
        <text x="842" y="60" textAnchor="middle" fontSize="9.8" fontFamily="Fira Code, monospace" fill="#166534">W_hy · h_t + b_y</text>

        {/* Parameter count box bottom right */}
        <rect x="728" y="196" width="228" height="62" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
        <text x="842" y="218" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0A345D">Total de Pesos em nn.RNN:</text>
        <text x="842" y="238" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0369A1">
          (F · H) + (H · H) + 2H
        </text>
        <text x="842" y="252" textAnchor="middle" fontSize="9" fill="#64748B">Independe do tamanho da janela L!</text>
      </svg>

      <div className="visual-caption">
        A ativação <code style={{ fontFamily: 'var(--font-mono)' }}>tanh</code> impede que somas recorrentes explodam rapidamente na ida, mantendo cada coordenada de <code style={{ fontFamily: 'var(--font-mono)' }}>h_t</code> entre -1 e +1.
      </div>
    </div>
  );
}
