import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ArrowRight, TrendingUp, Repeat } from 'lucide-react';
import MathView from '../MathView';

export default function RNNStepByStepSimulator() {
  const [currentStep, setCurrentStep] = useState(2); // Default t=3 (rich mid-sequence state for PDF!)
  const [isPlaying, setIsPlaying] = useState(false);

  const sequenceData = [
    { t: 1, x: 0.20 },
    { t: 2, x: 0.50 },
    { t: 3, x: 0.85 },
    { t: 4, x: 0.30 },
    { t: 5, x: 0.60 },
    { t: 6, x: 0.90 },
    { t: 7, x: 0.40 },
    { t: 8, x: 0.75 },
  ];

  // Clean numerical parameters matching PyTorch nn.RNN (tanh activation)
  const wih = 1.2;
  const whh = 0.6;
  const why = 1.1;
  const b = 0.0;

  const computedSteps = [];
  let prevH = 0.0;

  for (let i = 0; i < sequenceData.length; i++) {
    const xt = sequenceData[i].x;
    const inputContrib = xt * wih;
    const recContrib = prevH * whh;
    const sumVal = inputContrib + recContrib + b;
    const ht = Math.tanh(sumVal); // Matches nn.RNN tanh!
    const yt = ht * why;

    computedSteps.push({
      t: sequenceData[i].t,
      xt,
      prevH,
      inputContrib,
      recContrib,
      sumVal,
      ht,
      yt,
    });

    prevH = ht;
  }

  const step = computedSteps[currentStep];

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % sequenceData.length);
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, sequenceData.length]);

  return (
    <div className="visual-step-container" style={{ gap: '8px' }}>
      {/* Top Timestep Selector Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC', padding: '6px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0A345D', marginRight: '4px' }}>
            Instante:
          </span>
          {computedSteps.map((s, idx) => (
            <button
              key={s.t}
              onClick={() => { setCurrentStep(idx); setIsPlaying(false); }}
              style={{
                padding: '3px 9px',
                borderRadius: '6px',
                border: idx === currentStep ? '2px solid #0284C7' : '1px solid #CBD5E1',
                background: idx === currentStep ? '#0A345D' : '#FFFFFF',
                color: idx === currentStep ? '#FFFFFF' : '#475569',
                fontSize: '0.73rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              t={s.t} ({s.xt.toFixed(2)})
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="btn-interactive active"
            style={{ background: isPlaying ? '#D84315' : '#0284C7', borderColor: isPlaying ? '#D84315' : '#0284C7', padding: '4px 10px', fontSize: '0.73rem' }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            {isPlaying ? 'Pausar' : 'Animar'}
          </button>
          <button
            onClick={() => { setCurrentStep(0); setIsPlaying(false); }}
            className="btn-interactive"
            style={{ padding: '4px 8px' }}
            title="Voltar para t=1"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Middle: Active Recurrent Cell Flow */}
      <div style={{ background: '#FFFFFF', border: '1.5px solid #CBD5E1', borderRadius: '10px', padding: '10px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0A345D', textTransform: 'uppercase' }}>
            Fluxo Interno da Célula nn.RNN em t = {step.t}
          </span>
          <span className="badge-tag badge-cyan" style={{ fontSize: '0.7rem', padding: '2px 10px' }}>
            Pesos Fixos: W_ih = {wih} | W_hh = {whh} | W_hy = {why}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '6px 0 10px 0' }}>
          {/* Input x_t */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0369A1' }}>Entrada x_{step.t}</span>
            <div style={{ background: '#E0F2FE', border: '2px solid #0284C7', borderRadius: '8px', padding: '6px 14px', fontSize: '1rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#0369A1' }}>
              {step.xt.toFixed(2)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#0284C7' }}>× W_ih ({wih})</span>
            <div style={{ background: '#F0F9FF', border: '1px solid #38BDF8', borderRadius: '6px', padding: '3px 8px', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0369A1' }}>
              {step.inputContrib.toFixed(2)}
            </div>
          </div>

          <ArrowRight size={17} color="#0284C7" />

          {/* Sum z_t */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#475569' }}>Soma Linear z_{step.t}</span>
            <div style={{ background: '#F8FAFC', border: '2px solid #64748B', borderRadius: '8px', padding: '6px 12px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#0A345D', textAlign: 'center' }}>
              {step.inputContrib.toFixed(2)} + {step.recContrib.toFixed(2)}
              <div style={{ fontSize: '0.74rem', color: '#0369A1', borderTop: '1px dashed #CBD5E1', marginTop: '2px', paddingTop: '2px' }}>
                z = {step.sumVal.toFixed(2)}
              </div>
            </div>
          </div>

          <ArrowRight size={17} color="#0284C7" />

          {/* tanh Activation */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#6B21A8' }}>Ativação tanh(z)</span>
            <div style={{ background: '#F5F3FF', border: '2px solid #9333EA', borderRadius: '8px', padding: '5px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <svg width="42" height="20" viewBox="0 0 42 20">
                <line x1="2" y1="10" x2="40" y2="10" stroke="#CBD5E1" strokeWidth="1.2" />
                <path d="M 4 17 C 16 17, 18 10, 21 10 C 24 10, 26 3, 38 3" fill="none" stroke="#9333EA" strokeWidth="2.4" />
              </svg>
              <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#6B21A8' }}>
                h_{step.t} = {step.ht.toFixed(2)}
              </div>
            </div>
          </div>

          <ArrowRight size={17} color="#16A34A" />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#15803D' }}>× W_hy ({why})</span>
            <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '6px', padding: '3px 8px', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#166534' }}>
              Linear
            </div>
          </div>

          <ArrowRight size={17} color="#16A34A" />

          {/* Final Output y_hat_t */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#15803D' }}>Saída ŷ_{step.t}</span>
            <div style={{ background: '#DCFCE7', border: '2px solid #16A34A', borderRadius: '8px', padding: '6px 14px', fontSize: '1rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#14532D' }}>
              {step.yt.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Recurrent Feedback Strip */}
        <div style={{ background: '#F5F3FF', border: '1.5px dashed #9333EA', borderRadius: '8px', padding: '5px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '88%', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', fontWeight: 800, color: '#6B21A8' }}>
            <Repeat size={15} color="#7E22CE" />
            Memória Herdada (<MathView math={`h_{${step.t - 1}}`} />):
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.75rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0A345D' }}>
              h_{step.t - 1} = {step.prevH.toFixed(2)}
            </span>
            <span style={{ background: '#FFFFFF', border: '1px solid #C4B5FD', padding: '1px 8px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#6B21A8' }}>
              × W_hh ({whh}) = +{step.recContrib.toFixed(2)}
            </span>
            <span style={{ color: '#15803D', fontWeight: 700 }}>➔ Soma com a entrada atual!</span>
          </div>
        </div>
      </div>

      {/* Bottom: Trajectory Chart + Compact Step Table */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '12px', flex: 1 }}>
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '8px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, color: '#0A345D', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <TrendingUp size={14} color="#0284C7" /> Trajetória de x_t (Azul) vs. Memória h_t (Roxo)
            </span>
            <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#6B21A8', fontWeight: 700 }}>
              h_{step.t} ∈ [-1, +1]
            </span>
          </div>

          <svg width="100%" viewBox="0 0 430 125" style={{ width: '100%', flex: 1, maxHeight: '165px', overflow: 'visible' }}>
            <line x1="30" y1="16" x2="410" y2="16" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="30" y1="60" x2="410" y2="60" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="30" y1="104" x2="410" y2="104" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="22" y="19" fontSize="8.5" fill="#64748B" textAnchor="end">1.0</text>
            <text x="22" y="63" fontSize="8.5" fill="#64748B" textAnchor="end">0.5</text>
            <text x="22" y="107" fontSize="8.5" fill="#64748B" textAnchor="end">0.0</text>

            {/* Input x_t polyline */}
            <path
              d={computedSteps.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${46 + i * 50} ${104 - pt.xt * 86}`).join(' ')}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.4"
            />
            {/* Hidden state h_t polyline */}
            <path
              d={computedSteps.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${46 + i * 50} ${104 - pt.ht * 86}`).join(' ')}
              fill="none"
              stroke="#9333EA"
              strokeWidth="2.4"
              strokeDasharray="4 2"
            />

            {computedSteps.map((pt, i) => {
              const cx = 46 + i * 50;
              const cyX = 104 - pt.xt * 86;
              const cyH = 104 - pt.ht * 86;
              const isCurr = i === currentStep;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cyX} r={isCurr ? 5.5 : 3.4} fill="#0284C7" stroke="#FFF" strokeWidth="1.2" />
                  <circle cx={cx} cy={cyH} r={isCurr ? 5.5 : 3.4} fill="#9333EA" stroke="#FFF" strokeWidth="1.2" />
                  <text x={cx} y="119" fontSize="8.5" fill={isCurr ? '#0A345D' : '#64748B'} fontWeight={isCurr ? '800' : '500'} textAnchor="middle">
                    t={pt.t}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Exact Equation Summary Card */}
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '10px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px' }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#0A345D', marginBottom: '2px' }}>
            Equação Exata em t = {step.t}:
          </div>
          <div style={{ fontSize: '0.76rem', color: '#1E293B' }}>
            <MathView math={`h_{${step.t}} = \\tanh(${wih}\\cdot ${step.xt.toFixed(2)} + ${whh}\\cdot ${step.prevH.toFixed(2)}) = \\mathbf{${step.ht.toFixed(2)}}`} />
          </div>
          <div style={{ fontSize: '0.76rem', color: '#15803D', marginTop: '2px' }}>
            <MathView math={`\\hat{y}_{${step.t}} = ${why}\\cdot ${step.ht.toFixed(2)} = \\mathbf{${step.yt.toFixed(2)}}`} />
          </div>
          <div style={{ fontSize: '0.7rem', color: '#64748B', marginTop: '2px' }}>
            Mesma célula e mesmos pesos aplicados de <code style={{ fontFamily: 'var(--font-mono)' }}>t=1</code> até <code style={{ fontFamily: 'var(--font-mono)' }}>t=8</code>.
          </div>
        </div>
      </div>
    </div>
  );
}
