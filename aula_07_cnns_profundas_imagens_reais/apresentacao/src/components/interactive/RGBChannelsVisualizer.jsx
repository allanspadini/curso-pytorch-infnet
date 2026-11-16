import React from 'react';

export default function RGBChannelsVisualizer() {
  // Sample 4x4 RGB image pixel values [[R, G, B], ...]
  const rgbGrid = [
    [[255,   0,   0], [  0, 255,   0], [  0,   0, 255], [255, 255,   0]],
    [[255,   0, 255], [  0, 255, 255], [255, 255, 255], [  0,   0,   0]],
    [[200, 100,  50], [ 50, 200, 100], [100,  50, 200], [220, 180,  40]],
    [[ 80, 180, 240], [240,  80, 140], [140, 240,  80], [120, 120, 120]]
  ];

  const channels = [
    { name: 'Canal 0: Red (R)', color: '#DC2626', bg: '#FEF2F2', border: '#FECACA', idx: 0 },
    { name: 'Canal 1: Green (G)', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0', idx: 1 },
    { name: 'Canal 2: Blue (B)', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE', idx: 2 }
  ];

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="badge-tag badge-cyan">Decomposição RGB</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Como uma Imagem Colorida (4×4) Vira um Tensor (3, 4, 4) no PyTorch
          </h3>
        </div>
      </div>

      <div className="interactive-body" style={{ display: 'flex', gap: '18px', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        {/* Combined RGB Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#FFFFFF', padding: '14px', borderRadius: '12px', border: '1.5px solid #CBD5E1' }}>
          <div style={{ fontWeight: 700, marginBottom: '8px', color: '#0A345D', fontSize: '0.95rem' }}>
            Imagem RGB Combinada (4×4)
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 52px)',
            gap: '4px',
            padding: '10px',
            background: '#F1F5F9',
            borderRadius: '10px',
            border: '1px solid #CBD5E1'
          }}>
            {rgbGrid.map((row, r) =>
              row.map(([redVal, greenVal, blueVal], c) => (
                <div
                  key={`${r}-${c}`}
                  style={{
                    width: '52px',
                    height: '52px',
                    backgroundColor: `rgb(${redVal}, ${greenVal}, ${blueVal})`,
                    color: (redVal + greenVal + blueVal) > 380 ? '#0F172A' : '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.52rem',
                    fontWeight: '700',
                    fontFamily: 'var(--font-mono)',
                    borderRadius: '4px',
                    border: '1px solid rgba(15, 23, 42, 0.15)',
                    textAlign: 'center'
                  }}
                >
                  {redVal},{greenVal},{blueVal}
                </div>
              ))
            )}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            Cada pixel = trio (R, G, B)
          </div>
        </div>

        <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0A345D' }}>⇒</div>

        {/* 3 Separated Channel Matrices */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'stretch' }}>
          {channels.map((ch) => (
            <div
              key={ch.idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: ch.bg,
                padding: '12px',
                borderRadius: '12px',
                border: `2px solid ${ch.border}`
              }}
            >
              <span style={{ color: ch.color, fontWeight: 800, fontSize: '0.88rem', marginBottom: '8px' }}>
                {ch.name}
              </span>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 38px)',
                gap: '3px',
                background: '#FFFFFF',
                padding: '6px',
                borderRadius: '8px',
                border: `1px solid ${ch.border}`
              }}>
                {rgbGrid.map((row, r) =>
                  row.map((pixel, c) => {
                    const val = pixel[ch.idx];
                    const bg = ch.idx === 0 ? `rgb(${val},0,0)` : ch.idx === 1 ? `rgb(0,${val},0)` : `rgb(0,0,${val})`;
                    return (
                      <div
                        key={`${r}-${c}`}
                        style={{
                          width: '38px',
                          height: '38px',
                          background: bg,
                          color: val > 165 && ch.idx === 1 ? '#0F172A' : '#FFFFFF',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {val}
                      </div>
                    );
                  })
                )}
              </div>
              <span style={{ marginTop: '6px', fontSize: '0.75rem', color: '#334155', fontFamily: 'var(--font-mono)' }}>
                tensor[{ch.idx}, :, :]
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: '12px',
        background: '#EFF6FF',
        border: '1px solid #BFDBFE',
        borderRadius: '8px',
        padding: '8px 14px',
        textAlign: 'center',
        fontSize: '0.9rem',
        color: '#0A345D',
        fontWeight: 600
      }}>
        Formato PyTorch: <code style={{ fontFamily: 'var(--font-mono)', fontWeight: 800 }}>torch.Size([3, H, W])</code> — 3 matrizes 2D independentes processadas em paralelo pelos filtros convolucionais.
      </div>
    </div>
  );
}
