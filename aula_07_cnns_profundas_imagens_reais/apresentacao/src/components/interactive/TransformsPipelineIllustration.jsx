import React from 'react';

export default function TransformsPipelineIllustration() {
  const stages = [
    {
      num: '01',
      title: 'Imagem Bruta',
      code: 'PIL / RGB (H, W, 3)',
      desc: 'Valores inteiros [0..255] direto do disco.',
      bg: '#F8FAFC',
      border: '#94A3B8',
      badge: '#475569'
    },
    {
      num: '02',
      title: 'Resize & Augment',
      code: 'Flip / Rotation(15)',
      desc: 'Padroniza tamanho e varia orientação no treino.',
      bg: '#FFF7ED',
      border: '#FB923C',
      badge: '#EA580C'
    },
    {
      num: '03',
      title: 'ToTensor()',
      code: 'Tensor (3, H, W)',
      desc: 'Reordena para CHW e escala para [0.0, 1.0].',
      bg: '#EFF6FF',
      border: '#38BDF8',
      badge: '#0284C7'
    },
    {
      num: '04',
      title: 'Normalize(μ, σ)',
      code: 'Média ≈ 0, Desvio ≈ 1',
      desc: 'Estabiliza gradientes com padrão ImageNet.',
      bg: '#F0FDF4',
      border: '#4ADE80',
      badge: '#16A34A'
    }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Pré-Processamento</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Esteira de Transformações com torchvision.transforms.Compose([...])
          </h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr auto 1fr', gap: '10px', alignItems: 'center', padding: '18px 8px' }}>
        {stages.map((st, idx) => (
          <React.Fragment key={st.num}>
            <div style={{
              background: st.bg,
              border: `2px solid ${st.border}`,
              borderRadius: '14px',
              padding: '18px 14px',
              minHeight: '210px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 2px 8px rgba(15, 23, 42, 0.05)'
            }}>
              <div>
                <span style={{
                  display: 'inline-block',
                  background: st.badge,
                  color: '#FFFFFF',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: '12px',
                  marginBottom: '10px'
                }}>
                  ETAPA {st.num}
                </span>
                <h4 style={{ margin: '0 0 8px 0', color: '#0A345D', fontSize: '1.05rem' }}>{st.title}</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#334155', lineHeight: 1.45 }}>{st.desc}</p>
              </div>
              <div style={{
                background: '#FFFFFF',
                border: `1px solid ${st.border}`,
                borderRadius: '8px',
                padding: '6px 8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#0A345D',
                textAlign: 'center'
              }}>
                {st.code}
              </div>
            </div>
            {idx < stages.length - 1 && (
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0A345D', textAlign: 'center' }}>→</div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div style={{
        background: '#F8FAFC',
        border: '1px solid #CBD5E1',
        borderRadius: '10px',
        padding: '10px 16px',
        textAlign: 'center',
        fontSize: '0.9rem',
        color: '#1E293B',
        fontWeight: 600
      }}>
        Cada imagem carregada pelo <code style={{ fontFamily: 'var(--font-mono)' }}>DataLoader</code> passa automaticamente por essa esteira antes de entrar na CNN.
      </div>
    </div>
  );
}
