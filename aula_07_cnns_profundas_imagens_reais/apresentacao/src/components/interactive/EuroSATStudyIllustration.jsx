import React from 'react';

export default function EuroSATStudyIllustration() {
  const sampleClasses = [
    { name: 'Forest', desc: 'Copa densa (G alto)', bg: '#DCFCE7', border: '#16A34A', icon: '🌲' },
    { name: 'River', desc: 'Curso sinuoso (B alto)', bg: '#DBEAFE', border: '#2563EB', icon: '🌊' },
    { name: 'Highway', desc: 'Traçado linear (cinza)', bg: '#F1F5F9', border: '#475569', icon: '🛣️' },
    { name: 'Residential', desc: 'Malha urbana densa', bg: '#FEF3C7', border: '#D97706', icon: '🏘️' },
    { name: 'AnnualCrop', desc: 'Talhões agrícolas', bg: '#ECFCCB', border: '#65A30D', icon: '🌾' },
    { name: 'Industrial', desc: 'Galpões e pátios', bg: '#FCE7F3', border: '#DB2777', icon: '🏭' }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Estudo de Caso</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Dataset EuroSAT: 27.000 Imagens de Satélite (64×64 RGB) em 10 Classes
          </h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.1fr 1.6fr 0.1fr 1fr', gap: '10px', alignItems: 'center', padding: '12px 4px' }}>
        {/* Source */}
        <div style={{ background: '#EFF6FF', border: '2px solid #0284C7', borderRadius: '14px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '2.2rem', marginBottom: '6px' }}>🛰️</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#0A345D' }}>Satélite Sentinel-2</h4>
          <p style={{ margin: '0 0 10px 0', fontSize: '0.84rem', color: '#334155' }}>
            Disponível nativamente em <code style={{ fontFamily: 'var(--font-mono)' }}>torchvision.datasets.EuroSAT</code>
          </p>
          <div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#0369A1', fontFamily: 'var(--font-mono)' }}>
            (N, 3, 64, 64)
          </div>
        </div>

        <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0A345D', textAlign: 'center' }}>→</div>

        {/* Classes Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {sampleClasses.map((cl) => (
            <div key={cl.name} style={{
              background: cl.bg,
              border: `1.5px solid ${cl.border}`,
              borderRadius: '10px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '1.3rem' }}>{cl.icon}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0A345D' }}>{cl.name}</div>
                <div style={{ fontSize: '0.75rem', color: '#334155' }}>{cl.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0A345D', textAlign: 'center' }}>→</div>

        {/* Model Output */}
        <div style={{ background: '#F0FDF4', border: '2px solid #16A34A', borderRadius: '14px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '6px' }}>🧠</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#0A345D' }}>EuroSATCNN</h4>
          <p style={{ margin: '0 0 10px 0', fontSize: '0.84rem', color: '#334155' }}>
            Aprende cores e texturas aéreas para classificar as 10 classes.
          </p>
          <div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#15803D' }}>
            Treino leve no Colab
          </div>
        </div>
      </div>
    </div>
  );
}
