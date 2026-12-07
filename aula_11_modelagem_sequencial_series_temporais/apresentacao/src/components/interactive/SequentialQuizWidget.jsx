import React, { useState } from 'react';

export default function SequentialQuizWidget() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      question: '1. Por que NUNCA devemos aplicar train_test_split aleatório ou shuffle=True antes de fatiar uma série temporal?',
      options: [
        'A) Porque o PyTorch bloqueia tensores 3D gerados a partir de arrays embaralhados.',
        'B) Porque séries possuem autocorrelação: embaralhar vaza observações do futuro para prever o passado (Data Leakage temporal).',
        'C) Porque o MinMaxScaler exige dados ordenados em ordem decrescente.',
        'D) Porque reduz o número total de parâmetros da camada nn.RNN.'
      ],
      correct: 1,
      explanation: 'Em séries temporais a seta causal é rígida: partição cronológica estrita (passado → futuro) e scaler.fit() isolado no treino.'
    },
    {
      id: 2,
      question: '2. Com batch_first=True, qual é o formato do tensor de entrada X exigido pela camada nn.RNN no PyTorch?',
      options: [
        'A) (Features, Batch_Size, Channels, Width)',
        'B) (Seq_Len, Hidden_Dim, Batch_Size)',
        'C) (Batch_Size, Seq_Len, Features) — ex: (32, 12, 1) no AirPassengers.',
        'D) Um vetor 2D achatado (Batch_Size, Seq_Len * Features) igual à MLP.'
      ],
      correct: 2,
      explanation: 'Com batch_first=True, a dimensão 0 é o lote (Batch), a 1 são os passos temporais (Lookback L) e a 2 os atributos por instante (F).'
    },
    {
      id: 3,
      question: '3. Na chamada output, h_n = rnn(x) para prever apenas o próximo mês (Many-to-One), qual estado passamos à nn.Linear?',
      options: [
        'A) Apenas o primeiro passo output[:, 0, :], ignorando o restante da janela.',
        'B) O estado oculto consolidado do último passo: output[:, -1, :] (ou h_n[-1]).',
        'C) A matriz de pesos recorrentes W_hh diretamente sem entrada.',
        'D) A média aleatória de um tensor não inicializado.'
      ],
      correct: 1,
      explanation: 'Em t = L, o vetor output[:, -1, :] (equivalente a h_n da última camada) resume toda a memória acumulada da janela histórica.'
    },
    {
      id: 4,
      question: '4. Qual é a causa matemática do Vanishing Gradient na Vanilla RNN durante o Backpropagation Through Time (BPTT)?',
      options: [
        'A) O produtório repetido de matrizes Jacobianas W_hh^T · diag(1 - h_j²) ao retroceder T passos no tempo.',
        'B) A ausência completa de funções não-lineares dentro de nn.RNN.',
        'C) O uso de batch_first=True em vez de batch_first=False.',
        'D) O excesso de portões Forget e Input dentro da Vanilla RNN.'
      ],
      correct: 0,
      explanation: 'Multiplicar fatores menores que 1 dezenas de vezes encolhe exponencialmente o gradiente, apagando dependências de longo prazo.'
    }
  ];

  const handleSelect = (qId, optIdx) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    return score;
  };

  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Consolidação da Aula 11</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.06rem' }}>
            Quiz Interativo: Seta do Tempo, Tensores 3D, nn.RNN &amp; BPTT
          </h3>
        </div>
        <div>
          {submitted ? (
            <button
              className="btn-interactive"
              onClick={() => { setSubmitted(false); setSelectedAnswers({}); }}
            >
              🔄 Refazer Quiz
            </button>
          ) : (
            <button
              className="btn-interactive active"
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(selectedAnswers).length < questions.length}
            >
              ✅ Verificar Respostas ({Object.keys(selectedAnswers).length}/{questions.length})
            </button>
          )}
        </div>
      </div>

      {/* All 4 questions visible simultaneously in 2x2 grid (100% PDF compatible!) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', flex: 1, overflowY: 'auto' }}>
        {submitted && (
          <div style={{ gridColumn: 'span 2', background: '#ECFDF5', border: '2px solid #16A34A', padding: '6px 12px', borderRadius: '8px', color: '#15803D', textAlign: 'center', fontWeight: 800, fontSize: '0.9rem' }}>
            🎉 Resultado: {calculateScore()} de {questions.length} questões corretas!
          </div>
        )}

        {questions.map((q) => {
          const selected = selectedAnswers[q.id];
          const isCorrect = selected === q.correct;

          return (
            <div
              key={q.id}
              style={{
                background: '#F8FAFC',
                border: '1px solid #CBD5E1',
                padding: '9px 12px',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
              }}
            >
              <div style={{ fontWeight: 700, color: '#0A345D', fontSize: '0.8rem', lineHeight: 1.26 }}>
                {q.question}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {q.options.map((opt, idx) => {
                  const isThisSelected = selected === idx;
                  let btnBg = '#FFFFFF';
                  let btnBorder = '#CBD5E1';
                  let btnColor = '#1E293B';

                  if (isThisSelected) {
                    btnBg = '#0A345D';
                    btnBorder = '#0284C7';
                    btnColor = '#FFFFFF';
                  }

                  if (submitted) {
                    if (idx === q.correct) {
                      btnBg = '#16A34A';
                      btnBorder = '#15803D';
                      btnColor = '#FFFFFF';
                    } else if (isThisSelected && !isCorrect) {
                      btnBg = '#D84315';
                      btnBorder = '#C2410C';
                      btnColor = '#FFFFFF';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(q.id, idx)}
                      style={{
                        background: btnBg,
                        border: `1.5px solid ${btnBorder}`,
                        color: btnColor,
                        padding: '5px 9px',
                        borderRadius: '5px',
                        textAlign: 'left',
                        cursor: submitted ? 'default' : 'pointer',
                        fontSize: '0.74rem',
                        fontWeight: isThisSelected ? 700 : 500,
                        lineHeight: 1.22
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div style={{ background: isCorrect ? '#F0FDF4' : '#FFF7ED', borderLeft: `3px solid ${isCorrect ? '#16A34A' : '#D84315'}`, padding: '4px 8px', borderRadius: '4px', fontSize: '0.71rem', color: '#334155' }}>
                  <strong>Explicação:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
