import React from 'react';
import MathView from '../MathView';

export default function GradientClippingIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-orange">Proteção Numérica</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Geometria do Gradient Clipping por Norma Global
          </h3>
        </div>
        <span className="badge-tag badge-green">Preserva 100% da Direção!</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '16px', flex: 1, alignItems: 'center' }}>
        {/* Left: 2D Vector Circle SVG */}
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '10px', height: '100%', display: 'flex', alignItems: 'center' }}>
          <svg viewBox="0 0 460 320" style={{ width: '100%', height: 'auto', maxHeight: '340px' }}>
            <defs>
              <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#D84315" />
              </marker>
              <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#16A34A" />
              </marker>
              <marker id="arrGray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="40" y1="210" x2="430" y2="210" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="120" y1="305" x2="120" y2="20" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="415" y="228" fontSize="11" fontWeight="700" fill="#475569">∂L/∂w₁</text>
            <text x="128" y="32" fontSize="11" fontWeight="700" fill="#475569">∂L/∂w₂</text>

            {/* Safe sphere max_norm = 1.0 (completely inside viewBox) */}
            <circle cx="120" cy="210" r="85" fill="rgba(22, 163, 74, 0.08)" stroke="#16A34A" strokeWidth="2.2" strokeDasharray="6 4" />
            <rect x="214" y="226" width="166" height="22" rx="6" fill="#F0FDF4" stroke="#86EFAC" />
            <text x="297" y="241" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#15803D">Raio seguro: max_norm = 1.0</text>

            {/* Exploding Gradient Vector */}
            <line x1="120" y1="210" x2="370" y2="50" stroke="#D84315" strokeWidth="3.5" strokeDasharray="7 4" markerEnd="url(#arrRed)" />
            <text x="315" y="38" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#D84315">Gradiente Bruto g (||g||₂ = 4.2)</text>

            {/* Clipped Gradient Vector (exact same angle!) */}
            <line x1="120" y1="210" x2="189" y2="166" stroke="#16A34A" strokeWidth="4.5" markerEnd="url(#arrGreen)" />
            <circle cx="192" cy="164" r="5" fill="#16A34A" />
            <rect x="206" y="176" width="174" height="22" rx="6" fill="#DCFCE7" stroke="#16A34A" />
            <text x="293" y="191" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#15803D">Clipado (||g||₂ = 1.0)</text>

            {/* Wrong component-wise clipping comparison */}
            <rect x="120" y="125" width="85" height="85" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="120" y1="210" x2="205" y2="125" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 3" markerEnd="url(#arrGray)" />
            <text x="130" y="114" fontSize="9.5" fill="#64748B">(Corte por eixo distorceria o ângulo)</text>
          </svg>
        </div>

        {/* Right: Formula + PyTorch Step Order */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: '#EFF6FF', border: '1.5px solid #0284C7', borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0369A1', marginBottom: '6px' }}>
              REGRA DE REESCALA PROPORCIONAL
            </div>
            <div style={{ fontSize: '1.15rem', color: '#0A345D' }}>
              <MathView math="g \leftarrow g \cdot \frac{\text{max\_norm}}{\max(\|g\|_2,\; \text{max\_norm})}" block />
            </div>
            <div style={{ fontSize: '0.8rem', color: '#334155', marginTop: '6px' }}>
              Se <MathView math="\|g\|_2 \le 1.0" />, nada muda! Se <MathView math="\|g\|_2 > 1.0" />, todo o vetor encolhe mantendo o mesmo ângulo.
            </div>
          </div>

          <div style={{ background: '#F8FAFC', border: '1.5px solid #CBD5E1', borderRadius: '10px', padding: '14px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0A345D', marginBottom: '8px' }}>
              ORDEM OBRIGATÓRIA NO TRAINING LOOP:
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: 1.75, color: '#1E293B', background: '#FFFFFF', padding: '10px 12px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
              <div>1. optimizer.zero_grad()</div>
              <div>2. loss.backward()  <span style={{ color: '#64748B' }}># Calcula gradientes</span></div>
              <div style={{ color: '#15803D', fontWeight: 800 }}>3. clip_grad_norm_(model.parameters(), 1.0)</div>
              <div>4. optimizer.step()  <span style={{ color: '#64748B' }}># Atualiza pesos seguros</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="visual-caption">
        No Experimento 2 do notebook, o clipping com <code style={{ fontFamily: 'var(--font-mono)' }}>max_norm=1.0</code> contém picos de gradiente em LR alta sem desviar o rumo da otimização.
      </div>
    </div>
  );
}
