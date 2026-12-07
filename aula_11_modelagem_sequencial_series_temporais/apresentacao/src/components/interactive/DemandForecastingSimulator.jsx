import React, { useState } from 'react';
import { Plane, TrendingUp } from 'lucide-react';
import MathView from '../MathView';

export default function DemandForecastingSimulator() {
  const [lookback, setLookback] = useState(12);
  const [modelType, setModelType] = useState('rnn');
  const [seasonalityFactor, setSeasonalityFactor] = useState(1.0);
  const [currentMonth, setCurrentMonth] = useState(32);

  // Synthetic AirPassengers-like series (48 months = 4 years, upward trend + 12-month summer peak)
  const totalMonths = 48;
  const rawPassengers = [];

  for (let m = 0; m < totalMonths; m++) {
    const monthOfYear = m % 12;
    // Summer peak (months 5, 6, 7 = Jun, Jul, Aug)
    const seasonalWave =
      Math.sin(((monthOfYear - 2) * 2 * Math.PI) / 12) * 38 +
      (monthOfYear === 6 || monthOfYear === 7 ? 24 : 0);
    const amplitudeScale = 1 + m * 0.018;
    const trend = 120 + m * 3.4;
    const val = Math.max(80, Math.round(trend + seasonalWave * seasonalityFactor * amplitudeScale));
    rawPassengers.push(val);
  }

  const forecastHorizon = 6;
  const historyStart = Math.max(0, currentMonth - lookback);
  const historyWindow = rawPassengers.slice(historyStart, currentMonth);
  const groundTruthFuture = rawPassengers.slice(currentMonth, currentMonth + forecastHorizon);

  const histMean = historyWindow.reduce((a, b) => a + b, 0) / (historyWindow.length || 1);

  const predictions = [];
  for (let h = 0; h < groundTruthFuture.length; h++) {
    const futureM = currentMonth + h;
    const monthOfYear = futureM % 12;
    const seasonalWave =
      Math.sin(((monthOfYear - 2) * 2 * Math.PI) / 12) * 38 +
      (monthOfYear === 6 || monthOfYear === 7 ? 24 : 0);
    const amplitudeScale = 1 + futureM * 0.018;
    const trendVal = 120 + futureM * 3.4;

    if (modelType === 'moving_avg') {
      predictions.push(Math.round(histMean));
    } else if (modelType === 'linear') {
      // Linear regression captures straight trend, misses seasonal peaks
      predictions.push(Math.round(trendVal));
    } else {
      // Vanilla RNN: captures short/medium seasonal cycle well when lookback >= 12, degrades if lookback < 12
      const memoryQuality = lookback >= 12 ? 0.88 : 0.45;
      const predVal = trendVal * 0.98 + seasonalWave * seasonalityFactor * amplitudeScale * memoryQuality;
      predictions.push(Math.max(80, Math.round(predVal)));
    }
  }

  let sumAbsError = 0;
  let sumSquaredError = 0;
  let sumActual = 0;

  for (let i = 0; i < groundTruthFuture.length; i++) {
    const act = groundTruthFuture[i];
    const pred = predictions[i];
    const diff = pred - act;
    sumAbsError += Math.abs(diff);
    sumSquaredError += diff * diff;
    sumActual += act;
  }

  const wape = sumActual > 0 ? (sumAbsError / sumActual) * 100 : 0;
  const mae = groundTruthFuture.length > 0 ? sumAbsError / groundTruthFuture.length : 0;
  const rmse = groundTruthFuture.length > 0 ? Math.sqrt(sumSquaredError / groundTruthFuture.length) : 0;

  const maxVal = Math.max(...rawPassengers, ...predictions) + 25;
  const minVal = 70;
  const svgWidth = 560;
  const svgHeight = 205;

  const getX = (m) => (m / (totalMonths - 1)) * (svgWidth - 48) + 28;
  const getY = (v) => svgHeight - 24 - ((v - minVal) / (maxVal - minVal)) * (svgHeight - 44);

  return (
    <div className="sim-container">
      {/* Left Controls */}
      <div className="sim-controls-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
          <Plane size={18} color="#0A345D" />
          <h3 style={{ fontSize: '0.92rem', color: '#0A345D', margin: 0 }}>Simulador AirPassengers</h3>
        </div>

        <div className="control-group">
          <label><span>Arquitetura Comparada:</span></label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '5px' }}>
            <button
              className={`btn-interactive ${modelType === 'rnn' ? 'active' : ''}`}
              style={{ fontSize: '0.7rem', justifyContent: 'center', padding: '5px 6px' }}
              onClick={() => setModelType('rnn')}
            >
              nn.RNN
            </button>
            <button
              className={`btn-interactive ${modelType === 'linear' ? 'active' : ''}`}
              style={{ fontSize: '0.7rem', justifyContent: 'center', padding: '5px 6px' }}
              onClick={() => setModelType('linear')}
            >
              Linear
            </button>
            <button
              className={`btn-interactive ${modelType === 'moving_avg' ? 'active' : ''}`}
              style={{ fontSize: '0.7rem', justifyContent: 'center', padding: '5px 6px' }}
              onClick={() => setModelType('moving_avg')}
            >
              Média
            </button>
          </div>
        </div>

        <div className="control-group">
          <label>
            <span>Janela Lookback (<MathView math="w" />):</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{lookback} meses</span>
          </label>
          <input
            type="range"
            min="4"
            max="18"
            step="2"
            value={lookback}
            onChange={(e) => setLookback(parseInt(e.target.value, 10))}
          />
        </div>

        <div className="control-group">
          <label>
            <span>Corte Cronológico (<MathView math="t" />):</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>Mês {currentMonth}</span>
          </label>
          <input
            type="range"
            min="20"
            max="40"
            step="1"
            value={currentMonth}
            onChange={(e) => setCurrentMonth(parseInt(e.target.value, 10))}
          />
        </div>

        <div className="control-group">
          <label>
            <span>Amplitude Sazonal:</span>
            <span style={{ color: '#0284C7', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{seasonalityFactor.toFixed(1)}×</span>
          </label>
          <input
            type="range"
            min="0.4"
            max="1.6"
            step="0.2"
            value={seasonalityFactor}
            onChange={(e) => setSeasonalityFactor(parseFloat(e.target.value))}
          />
        </div>

        {/* Window Shape Summary */}
        <div style={{ marginTop: 'auto', background: '#FFFFFF', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0A345D' }}>Tensor da Janela Atual:</div>
          <div style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#0369A1', fontWeight: 700 }}>
            X_t.shape = (1, {lookback}, 1)
          </div>
          <div style={{ fontSize: '0.71rem', color: lookback >= 12 ? '#15803D' : '#C2410C', fontWeight: 700 }}>
            {lookback >= 12 ? '✓ Cobre ciclo anual completo (12m)' : '⚠ Janela < 12m perde sazonalidade anual'}
          </div>
        </div>
      </div>

      {/* Right Display */}
      <div className="sim-display-panel">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <div className="metric-val-box">
            <div className="metric-label">WAPE (% Volume)</div>
            <div className="metric-num" style={{ color: wape < 8 ? '#15803D' : wape < 15 ? '#0284C7' : '#D84315' }}>
              {wape.toFixed(1)}%
            </div>
          </div>
          <div className="metric-val-box">
            <div className="metric-label">MAE (Passageiros)</div>
            <div className="metric-num">{mae.toFixed(1)}</div>
          </div>
          <div className="metric-val-box">
            <div className="metric-label">RMSE (Penaliza Picos)</div>
            <div className="metric-num">{rmse.toFixed(1)}</div>
          </div>
        </div>

        <div style={{ flex: 1, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '10px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.73rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ color: '#0284C7', fontWeight: 700 }}>━━ Série Passada (Treino)</span>
              <span style={{ color: '#16A34A', fontWeight: 700 }}>━━ Real Futuro (Teste)</span>
              <span style={{ color: '#EA580C', fontWeight: 700 }}>╍╍ Previsão ({modelType === 'rnn' ? 'nn.RNN' : modelType === 'linear' ? 'Linear' : 'Média'})</span>
            </div>
            <span className="badge-tag badge-cyan" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
              Janela Azul = Entrada X_t ({lookback}m)
            </span>
          </div>

          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} style={{ width: '100%', flex: 1, maxHeight: '310px', overflow: 'visible' }}>
            {/* Horizontal grid */}
            {[0.25, 0.5, 0.75].map((f, i) => {
              const gy = 20 + f * (svgHeight - 44);
              return <line key={i} x1="28" y1={gy} x2={svgWidth - 20} y2={gy} stroke="#E2E8F0" strokeWidth="1" />;
            })}

            {/* Lookback Window Shading */}
            <rect
              x={getX(historyStart)}
              y={14}
              width={Math.max(4, getX(currentMonth) - getX(historyStart))}
              height={svgHeight - 36}
              fill="#BAE6FD"
              fillOpacity="0.35"
              stroke="#38BDF8"
              strokeWidth="1.2"
              rx={5}
            />
            <text
              x={(getX(historyStart) + getX(currentMonth)) / 2}
              y={27}
              textAnchor="middle"
              fontSize="9"
              fontWeight="800"
              fill="#0369A1"
            >
              X_t (w={lookback})
            </text>

            {/* Future Test Horizon Shading */}
            <rect
              x={getX(currentMonth)}
              y={14}
              width={getX(currentMonth + forecastHorizon) - getX(currentMonth)}
              height={svgHeight - 36}
              fill="#DCFCE7"
              fillOpacity="0.45"
              rx={5}
            />

            {/* Split Vertical Line */}
            <line
              x1={getX(currentMonth)}
              y1={10}
              x2={getX(currentMonth)}
              y2={svgHeight - 22}
              stroke="#0A345D"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text x={getX(currentMonth)} y={9} fontSize="9" fill="#0A345D" textAnchor="middle" fontWeight="800">
              Corte t={currentMonth}
            </text>

            {/* Past series */}
            <path
              d={rawPassengers.slice(0, currentMonth + 1).map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(val)}`).join(' ')}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.4"
            />

            {/* Ground truth future */}
            <path
              d={rawPassengers.slice(currentMonth, currentMonth + forecastHorizon + 1).map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(currentMonth + idx)} ${getY(val)}`).join(' ')}
              fill="none"
              stroke="#16A34A"
              strokeWidth="2.6"
            />

            {/* Predictions */}
            <path
              d={predictions.map((val, idx) => `${idx === 0 ? `M ${getX(currentMonth)} ${getY(rawPassengers[currentMonth])} L` : 'L'} ${getX(currentMonth + idx + 1)} ${getY(val)}`).join(' ')}
              fill="none"
              stroke="#EA580C"
              strokeWidth="2.6"
              strokeDasharray="5 3"
            />

            {predictions.map((val, idx) => (
              <circle
                key={idx}
                cx={getX(currentMonth + idx + 1)}
                cy={getY(val)}
                r="3.8"
                fill="#EA580C"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.73rem', color: '#475569', borderTop: '1px solid #E2E8F0', paddingTop: '6px' }}>
            <span>Mês 1 (Passado)</span>
            <span style={{ color: '#0A345D', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
              <TrendingUp size={14} color="#0284C7" />
              Regressão Linear traça apenas a reta média; <code style={{ fontFamily: 'var(--font-mono)' }}>nn.RNN</code> acompanha os picos sazonais!
            </span>
            <span>Mês 48 (Futuro)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
