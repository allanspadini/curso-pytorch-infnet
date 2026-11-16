import React from 'react';
import { Layers } from 'lucide-react';

export default function DeepCNNArchitectureViewer() {
  const blocks = [
    {
      name: 'Entrada RGB',
      tensor: '3 × 64 × 64',
      desc: 'Imagem de satélite EuroSAT normalizada.',
      details: 'Tensor NCHW com 3 canais (R, G, B).',
      color: '#1BB5D8'
    },
    {
      name: 'Bloco Conv 1',
      tensor: '32 × 32 × 32',
      desc: 'Conv2d(3→32) + BatchNorm2d + ReLU + MaxPool2d(2)',
      details: 'Detecta bordas, linhas de rodovias e margens de rios.',
      color: '#0A345D'
    },
    {
      name: 'Bloco Conv 2',
      tensor: '64 × 16 × 16',
      desc: 'Conv2d(32→64) + BatchNorm2d + ReLU + MaxPool2d(2)',
      details: 'Combina bordas em texturas de vegetação e malhas urbanas.',
      color: '#7CB342'
    },
    {
      name: 'Bloco Conv 3',
      tensor: '128 × 8 × 8',
      desc: 'Conv2d(64→128) + BatchNorm2d + ReLU + MaxPool2d(2)',
      details: 'Captura padrões semânticos das 10 classes de uso do solo.',
      color: '#AB47BC'
    },
    {
      name: 'Cabeça Densa',
      tensor: '8.192 → 256 → 10',
      desc: 'Flatten + Dropout(0.4) + Linear(8192,256) + Linear(256,10)',
      details: 'Produz os 10 logits finais para CrossEntropyLoss.',
      color: '#FF7043'
    }
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      height: '100%',
      justifyContent: 'center'
    }}>
      {/* All 5 Pipeline Blocks Visible Simultaneously */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '12px'
      }}>
        {blocks.map((b, idx) => (
          <div
            key={idx}
            style={{
              background: '#FFFFFF',
              border: `2px solid ${b.color}`,
              borderRadius: '12px',
              padding: '14px',
              boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px',
              minHeight: '230px'
            }}
          >
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: b.color,
                background: `${b.color}18`,
                padding: '3px 8px',
                borderRadius: '12px',
                marginBottom: '8px'
              }}>
                Etapa 0{idx + 1}
              </span>
              <h4 style={{ fontSize: '1rem', color: '#0A345D', margin: '0 0 6px 0' }}>{b.name}</h4>
              <p style={{ fontSize: '0.78rem', color: '#1E293B', fontWeight: 600, fontFamily: 'var(--font-mono)', margin: '0 0 6px 0', lineHeight: 1.35 }}>
                {b.desc}
              </p>
              <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0, lineHeight: 1.4 }}>
                {b.details}
              </p>
            </div>
            <div style={{
              fontSize: '0.82rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              background: '#F1F5F9',
              padding: '6px 8px',
              borderRadius: '6px',
              color: '#0A345D',
              textAlign: 'center'
            }}>
              {b.tensor}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Banner Always Visible */}
      <div style={{
        background: '#F8FAFC',
        borderLeft: '5px solid #1BB5D8',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <Layers size={22} color="#0A345D" />
        <div style={{ fontSize: '0.95rem', color: '#1E293B', fontWeight: 600 }}>
          Regra de Ouro da CNN: a resolução espacial encolhe (<code style={{ fontFamily: 'var(--font-mono)' }}>64 → 32 → 16 → 8</code>) enquanto a profundidade de canais cresce (<code style={{ fontFamily: 'var(--font-mono)' }}>3 → 32 → 64 → 128</code>).
        </div>
      </div>
    </div>
  );
}
