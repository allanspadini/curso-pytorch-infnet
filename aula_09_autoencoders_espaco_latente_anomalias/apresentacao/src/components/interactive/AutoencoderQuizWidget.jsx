import React, { useState } from 'react';

export default function AutoencoderQuizWidget() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      question: '1. No Estudo de Caso 2, a entrada tem 1×64×64 (4.096 px) e o Encoder entrega 32×16×16 (8.192 valores). Qual o efeito?',
      options: [
        'A) Compressão ótima de 50%, ideal para filtrar parasitas.',
        'B) Expansão de 2× (falso bottleneck): a rede vira quase identidade e reconstrói até anomalias.',
        'C) Desaparecimento imediato dos gradientes na primeira época.',
        'D) Impossibilidade matemática de usar nn.ConvTranspose2d no Decoder.'
      ],
      correct: 1,
      explanation: 'Com 8.192 > 4.096 não há gargalo: sobra capacidade para copiar padrões anômalos, deixando o MSE de normais (0.0261) e parasitadas (0.0308) quase iguais.'
    },
    {
      id: 2,
      question: '2. Qual a vantagem do ConvAutoencoder (Conv2d + ConvTranspose2d) frente ao Autoencoder Denso (MLP)?',
      options: [
        'A) Preserva a vizinhança espacial 2D e reduz drasticamente os parâmetros via pesos compartilhados.',
        'B) Exige nn.Flatten() logo antes da primeira convolução.',
        'C) Elimina a necessidade de função de perda MSELoss.',
        'D) Funciona apenas quando Dim(Z) é maior que Dim(X).'
      ],
      correct: 0,
      explanation: 'Filtros 2D preservam bordas e estruturas locais com ~12× menos pesos do que camadas lineares esticadas.'
    },
    {
      id: 3,
      question: '3. O que esperamos ver no t-SNE 2D do espaço latente Z de um Autoencoder bem treinado apenas com normais?',
      options: [
        'A) Normais e anomalias perfeitamente misturadas na mesma nuvem central.',
        'B) Células normais agrupadas em clusters coesos e anomalias projetadas isoladas na periferia.',
        'C) Todos os vetores Z exatamente iguais a zero.',
        'D) A curva de perda por época substituindo as coordenadas 2D.'
      ],
      correct: 1,
      explanation: 'O gargalo organiza o manifold normal em regiões compactas; padrões inéditos caem fora desses agrupamentos.'
    },
    {
      id: 4,
      question: '4. Como substituir corretamente a regra ingênua τ = μ_treino + 2σ_treino em triagem médica?',
      options: [
        'A) Usar μ_treino + 5σ_treino para reduzir ainda mais o Recall.',
        'B) Calibrar τ em validação mista rotulada via curvas ROC/PR fixando a Sensibilidade alvo (ex: Recall ≥ 95%).',
        'C) Escolher τ diretamente olhando o conjunto de teste final.',
        'D) Treinar o Autoencoder apenas com imagens parasitadas.'
      ],
      correct: 1,
      explanation: 'Um conjunto de validação com normais e anomalias permite escolher τ guiado pelo Recall clínico sem vazar dados do teste.'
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
          <span className="badge-tag badge-cyan">Consolidação &amp; Estudo de Caso 2</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.08rem' }}>
            Quiz Interativo: Bottleneck, Espaço Latente &amp; Calibração de Limiares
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
          <div style={{ gridColumn: 'span 2', background: '#ECFDF5', border: '2px solid #16A34A', padding: '6px 12px', borderRadius: '8px', color: '#15803D', textAlign: 'center', fontWeight: 800, fontSize: '0.92rem' }}>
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
              <div style={{ fontWeight: 700, color: '#0A345D', fontSize: '0.82rem', lineHeight: 1.28 }}>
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
                        fontSize: '0.75rem',
                        fontWeight: isThisSelected ? 700 : 500,
                        lineHeight: 1.24
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div style={{ background: isCorrect ? '#F0FDF4' : '#FFF7ED', borderLeft: `3px solid ${isCorrect ? '#16A34A' : '#D84315'}`, padding: '4px 8px', borderRadius: '4px', fontSize: '0.72rem', color: '#334155' }}>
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
