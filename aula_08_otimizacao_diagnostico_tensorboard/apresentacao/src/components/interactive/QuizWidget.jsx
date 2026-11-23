import React, { useState } from 'react';

export default function QuizWidget() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      question: '1. No UTKFace + TensorBoard (Aula 08), como adaptamos a CNN para regressão e comparamos experimentos?',
      options: [
        'A) Saída Linear(128, 1) sem ativação + MSELoss, gravando cada treino em subpastas de runs/aula08_utkface/.',
        'B) Saída com Softmax de 100 classes e todos os testes sobrescrevendo o mesmo arquivo de log.',
        'C) ReLU obrigatória na saída final para impedir qualquer erro residual durante o treino.',
        'D) CrossEntropyLoss aplicada diretamente sobre a idade contínua extraída do arquivo.'
      ],
      correct: 0,
      explanation: 'Regressão contínua usa saída linear única (sem Softmax/ReLU) com MSELoss; gravar cada experimento em sua própria subpasta de runs/ permite comparar curvas lado a lado no TensorBoard.'
    },
    {
      id: 2,
      question: '2. Qual é a diferença central do otimizador AdamW em relação ao Adam clássico?',
      options: [
        'A) O AdamW remove completamente a estimativa de momento de 1ª ordem.',
        'B) O AdamW desacopla o Weight Decay do passo adaptativo, penalizando os pesos de forma uniforme.',
        'C) O AdamW só pode ser utilizado em arquiteturas MLP tabulares.',
        'D) O AdamW substitui a função de perda MSELoss pela CrossEntropyLoss.'
      ],
      correct: 1,
      explanation: 'No Adam original, a penalização L2 era escalonada pela variância dos gradientes. O AdamW aplica o Weight Decay diretamente sobre os pesos, melhorando a generalização.'
    },
    {
      id: 3,
      question: '3. O que faz exatamente torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)?',
      options: [
        'A) Zera todas as camadas cuja norma de gradiente ultrapassar 1.0.',
        'B) Reduz proporcionalmente todo o vetor de gradientes se ||∇L||₂ > 1.0, preservando 100% da direção.',
        'C) Congela a taxa de aprendizado em 1.0 até o final do treinamento.',
        'D) Substitui automaticamente valores NaN pela média do batch.'
      ],
      correct: 1,
      explanation: 'O clipping por norma global divide todos os gradientes pelo mesmo fator max_norm / ||g||₂ quando o teto é excedido, contendo a velocidade sem distorcer o rumo da descida.'
    },
    {
      id: 4,
      question: '4. Qual é a combinação correta para reagir a platôs e persistir o melhor modelo em produção?',
      options: [
        'A) StepLR + torch.save(model, "model.pt") no final da última época.',
        'B) ReduceLROnPlateau monitorando val_loss + torch.save(model.state_dict(), path) quando val_loss cai.',
        'C) Taxa fixa alta + salvar o modelo apenas quando train_loss chegar a zero.',
        'D) Aumentar o learning rate sempre que o erro de validação parar de cair.'
      ],
      correct: 1,
      explanation: 'ReduceLROnPlateau reduz a taxa ao detectar estagnação na validação, e salvar apenas model.state_dict() no menor erro de validação garante portabilidade e evita overfitting.'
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
          <span className="badge-tag badge-cyan">Consolidação de Conhecimento</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.12rem' }}>
            Quiz Interativo: Regressão Visual, Otimização &amp; Diagnóstico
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', flex: 1, overflowY: 'auto' }}>
        {submitted && (
          <div style={{ gridColumn: 'span 2', background: '#ECFDF5', border: '2px solid #16A34A', padding: '8px 12px', borderRadius: '8px', color: '#15803D', textAlign: 'center', fontWeight: 800, fontSize: '0.96rem' }}>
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
                padding: '10px 12px',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <div style={{ fontWeight: 700, color: '#0A345D', fontSize: '0.84rem', lineHeight: 1.3 }}>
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
                        padding: '6px 9px',
                        borderRadius: '5px',
                        textAlign: 'left',
                        cursor: submitted ? 'default' : 'pointer',
                        fontSize: '0.76rem',
                        fontWeight: isThisSelected ? 700 : 500,
                        lineHeight: 1.25
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div style={{ background: isCorrect ? '#F0FDF4' : '#FFF7ED', borderLeft: `3px solid ${isCorrect ? '#16A34A' : '#D84315'}`, padding: '5px 8px', borderRadius: '4px', fontSize: '0.74rem', color: '#334155' }}>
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
