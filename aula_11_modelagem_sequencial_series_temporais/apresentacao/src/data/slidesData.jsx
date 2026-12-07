import React from 'react';
import IIDBreakdownIllustration from '../components/interactive/IIDBreakdownIllustration';
import MLPTemporalBottleneckIllustration from '../components/interactive/MLPTemporalBottleneckIllustration';
import SlidingWindowFormulaIllustration from '../components/interactive/SlidingWindowFormulaIllustration';
import DemandForecastingSimulator from '../components/interactive/DemandForecastingSimulator';
import Tensor3DPyTorchIllustration from '../components/interactive/Tensor3DPyTorchIllustration';
import VanillaRNNFormulaIllustration from '../components/interactive/VanillaRNNFormulaIllustration';
import RNNStepByStepSimulator from '../components/interactive/RNNStepByStepSimulator';
import TemporalWeightSharingIllustration from '../components/interactive/TemporalWeightSharingIllustration';
import RNNUnrolledStepDiagram from '../components/interactive/RNNUnrolledStepDiagram';
import BPTTFormulaIllustration from '../components/interactive/BPTTFormulaIllustration';
import RNNVanishingGradientSimulator from '../components/interactive/RNNVanishingGradientSimulator';
import MemoryCollapseRegimesIllustration from '../components/interactive/MemoryCollapseRegimesIllustration';
import SequentialQuizWidget from '../components/interactive/SequentialQuizWidget';

export const slidesData = [
  // Slide 1: Capa
  {
    id: 1,
    type: 'title',
    title: 'Modelagem de Dados Sequenciais & Redes Recorrentes (RNNs)',
    subtitle: 'Aula 11 — Da Quebra da Hipótese I.I.D. ao Janelamento Deslizante, Tensores 3D e BPTT no PyTorch',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas | Graduação Faculdade Infnet',
    notes: `Olá a todos e sejam muito bem-vindos à nossa décima primeira aula de Redes Neurais Profundas!

Até a Aula 10, trabalhamos com dados tabulares e imagens sob uma premissa silenciosa: cada linha ou fotografia era independente das demais. Mas no mundo real — demanda de passageiros aéreos, consumo de energia elétrica, sinais vitais em UTIs, cotações financeiras e linguagem natural — a ordem dos eventos carrega toda a física do problema!

Hoje iniciamos a frente de modelagem sequencial — base direta da Opção LSTM/GRU do Projeto 2 e ponte para o Estudo de Caso 3 na Aula 12. Vamos entender visualmente por que a hipótese I.I.D. falha no tempo, dominar o algoritmo de Janelamento Deslizante sem vazamento temporal, construir tensores 3D no PyTorch com batch_first=True, dissecar o estado oculto da Vanilla RNN (nn.RNN) e demonstrar matematicamente por que o Backpropagation Through Time sofre com desaparecimento e explosão de gradientes. Vamos direto ao primeiro conceito!`
  },

  // Slide 2: A Quebra da Hipótese I.I.D.
  {
    id: 2,
    type: 'custom',
    title: 'A Quebra da Hipótese I.I.D. e o Vazamento Temporal',
    subtitle: 'Por que embaralhar amostras destrói a causalidade e falsifica métricas em séries temporais',
    component: <IIDBreakdownIllustration />,
    notes: `Observem os dois cenários lado a lado na tela.

À esquerda temos o mundo das Aulas 01 a 10: dados tabulares e visão computacional obedecem à hipótese I.I.D. — variáveis Independentes e Identicamente Distribuídas. A foto de um gato avaliada agora não depende da foto de um cachorro avaliada antes. Por isso, usar shuffle=True e sortear 80% de treino aleatório é ótimo: evita vieses de ordenação do arquivo sem vazar nada.

À direita entramos nas séries temporais: aqui existe forte autocorrelação! O número de passageiros ou a temperatura no instante t depende diretamente de t-1, t-2 e t-12. Se você aplicar um train_test_split aleatório ou embaralhar a série bruta antes de separar treino e teste, a rede vai ver o valor de quarta-feira e sexta-feira no treino e depois será "testada" para adivinhar a quinta-feira! Isso é Data Leakage temporal grave.

A regra de ouro está na barra verde inferior: a partição em séries temporais é SEMPRE estritamente cronológica — primeiros 70% dos meses para Treino, 15% seguintes para Validação e 15% finais para Teste —, ajustando o MinMaxScaler.fit() exclusivamente sobre o passado de treino!`
  },

  // Slide 3: Por Que MLPs Falham em Sequências
  {
    id: 3,
    type: 'custom',
    title: 'Por Que MLPs e Regressões Simples Falham em Sequências?',
    subtitle: 'Rigidez de janela fixa, explosão de pesos e ausência de invariância temporal',
    component: <MLPTemporalBottleneckIllustration />,
    notes: `Uma pergunta natural surge logo em seguida: se eu já recortei uma janela passada de 7 dias, por que não passo esses 7 números direto em uma MLP comum com nn.Linear(7, H)?

O diagrama mostra os dois gargalos fatais dessa ideia:
1. No cartão laranja à esquerda, vemos a Rigidez Dimensional: uma camada nn.Linear(7, H) exige exatamente 7 entradas fixas. Se na produção quisermos avaliar 8 dias ou uma sequência de comprimento variável, a matriz quebra com erro de shape! Além disso, cada posição temporal (x_1, x_2, ..., x_7) recebe um peso isolado (w_1 a w_7) que não conversa com os vizinhos, explodindo parâmetros quando esticamos janelas longas multivariadas.
2. No cartão lilás à direita, vemos a Cegueira ao Deslocamento Temporal: reparem na Série A (com pico no instante t=2, ativando o peso w_2) e na Série B (exatamente o mesmo pico deslocado para t=5, caindo no peso w_5). Para a MLP, são dois eventos totalmente estranhos — ela teria que reaprender o padrão do zero em cada posição do calendário!

Assim como imagens pediram filtros espaciais compartilhados na CNN, sequências pedem pesos compartilhados no tempo somados a um vetor de memória contínua: o estado oculto h_t.`
  },

  // Slide 4: Algoritmo de Janelamento Deslizante
  {
    id: 4,
    type: 'custom',
    title: 'O Algoritmo de Janelamento Deslizante (Sliding Window)',
    subtitle: 'Fatiando séries contínuas em pares supervisionados (X_t, y_t) passo a passo',
    component: <SlidingWindowFormulaIllustration />,
    notes: `Como transformamos uma coluna única de números — como os 144 meses de passageiros do dataset AirPassengers — em entradas X e alvos y para treinamento supervisionado? Usando o algoritmo de Janelamento Deslizante (Sliding Window)!

Vejam a fórmula em destaque no topo: fixamos um tamanho de janela histórica w (chamado de Lookback). Para prever o instante t, empacotamos os w valores imediatamente anteriores [x_{t-w}, ..., x_{t-1}] como vetor de entrada X_t, e definimos o próprio x_t como alvo escalar y_t!

Acompanhem as três janelas ilustradas na matriz abaixo (usando w = 4 para visualização direta):
- Na Janela #1, lemos Jan, Fev, Mar e Abr [112, 118, 132, 129] em azul para prever Maio (y = 121, em verde).
- Deslizamos o marcador um mês para a direita (stride = 1): na Janela #2, Maio entra no final da janela azul [118, 132, 129, 121] e Junho vira o novo alvo (y = 135).
- Na Janela #3, lemos de Março a Junho para prever Julho (y = 148).

No nosso notebook prático com AirPassengers (N = 144 meses), usamos w = 12 meses para cobrir um ciclo sazonal anual inteiro, gerando N - w = 132 pares cronológicos!`
  },

  // Slide 5: Simulador Interativo AirPassengers / Sliding Window
  {
    id: 5,
    type: 'custom',
    title: 'Simulador Interativo: Lookback, Sazonalidade & Previsão',
    subtitle: 'Compare Regressão Linear, Média Móvel e Vanilla RNN (nn.RNN) em dados estilo AirPassengers',
    component: <DemandForecastingSimulator />,
    notes: `Vamos testar essa dinâmica ao vivo no simulador!

Esta série reproduz o comportamento clássico do dataset AirPassengers do nosso notebook: uma tendência de crescimento contínuo combinada com ondas sazonais de férias a cada 12 meses, avaliada pelas três métricas oficiais de negócio — WAPE, MAE e RMSE.

Façam três experimentos rápidos com a turma:
1. Cliquem no modelo 'Linear' ou 'Média': reparem como a Regressão Linear captura apenas a rampa reta de crescimento, errando feio todos os picos de alta temporada e derrubando o WAPE!
2. Voltem para 'nn.RNN' com Lookback w = 12 meses: a faixa azul sombreada cobre um ano completo de contexto, permitindo que a rede recorrente acompanhe tanto a inclinação quanto os picos sazonais futuros em laranja!
3. Agora reduzam o slider de Lookback para w = 4 ou w = 6 meses: como a janela azul fica curta demais para enxergar o verão do ano anterior, a precisão da previsão sazonal degrada imediatamente. Escolher w alinhado ao ciclo físico do domínio é metade do sucesso em séries temporais!`
  },

  // Slide 6: Convenção de Tensores 3D no PyTorch
  {
    id: 6,
    type: 'custom',
    title: 'A Convenção de Tensores 3D no PyTorch (batch_first=True)',
    subtitle: 'Dominando as dimensões (Batch, Seq_Len, Features) e os retornos output vs. h_n',
    component: <Tensor3DPyTorchIllustration />,
    notes: `Chegamos a um dos slides mais importantes para não sofrer com erros de dimensão no código do Projeto 2!

À esquerda vemos o cubo isométrico de entrada das camadas recorrentes do PyTorch (nn.RNN, nn.LSTM e nn.GRU) quando ativamos batch_first=True: todo lote X DEVE ser um tensor 3D com shape (Batch, Seq_Len, Features):
- Dimensão 0 (Batch B): quantas janelas independentes processamos em paralelo na GPU (ex: 32);
- Dimensão 1 (Seq_Len L): quantos passos de tempo tem cada janela (ex: 12 meses);
- Dimensão 2 (Features F): quantas variáveis medimos em cada instante. No AirPassengers medimos apenas 1 variável (passageiros), logo precisamos fazer X.unsqueeze(-1) para sair de (32, 12) para (32, 12, 1)!

Agora olhem o painel direito: toda chamada output, h_n = self.rnn(x) devolve DOIS tensores:
1. output tem shape (B, L, H) — ex: (32, 12, 32) — guardando os estados ocultos intermediários de TODOS os 12 meses;
2. h_n tem shape (num_layers, B, H) — ex: (1, 32, 32) — guardando apenas o estado consolidado após o último passo t = L.

Para previsão do próximo passo (Many-to-One), pegamos o último instante com output[:, -1, :] (que tem shape 32 por 32) e entregamos para nn.Linear(32, 1) gerar a predição final!`
  },

  // Slide 7: Equação e Anatomia da Vanilla RNN
  {
    id: 7,
    type: 'custom',
    title: 'Anatomia e Equação Central da Vanilla RNN (nn.RNN)',
    subtitle: 'Como a célula combina a observação presente com o estado oculto herdado via tanh',
    component: <VanillaRNNFormulaIllustration />,
    notes: `Vamos abrir a caixa-preta da célula nn.RNN e enxergar exatamente o que acontece dentro dela a cada passo t!

Acompanhem a equação no topo e o diagrama colorido abaixo:
No instante t, duas informações entram simultaneamente na célula azul:
1. Por baixo (em ciano) chega a observação atual x_t, multiplicada pela matriz de pesos de entrada W_{ih};
2. Pela esquerda (em roxo) chega o vetor de estado oculto h_{t-1} — a memória resumida que veio do instante anterior —, multiplicado pela matriz recorrente quadrada W_{hh}.

Somamos as duas contribuições junto com os vieses no nó Sigma e passamos o resultado pela função tangente hiperbólica tanh(z), que achata suavemente qualquer valor para o intervalo limitado entre -1 e +1. Essa compressão é essencial na Vanilla RNN: sem ela, multiplicar somas repetidas por dezenas de passos explodiria as ativações já no forward pass!

O novo estado h_t resultante cumpre dupla missão: segue para a direita alimentando o passo t+1 e sobe para a cabeça linear W_{hy} quando queremos emitir a previsão y_hat_t.`
  },

  // Slide 8: Simulador Passo a Passo da Recorrência
  {
    id: 8,
    type: 'custom',
    title: 'Simulador Interativo: Evolução Passo a Passo do Estado Oculto (h_t)',
    subtitle: 'Inspecione a aritmética exata da recorrência com tanh de t = 1 até t = 8',
    component: <RNNStepByStepSimulator />,
    notes: `Vamos acompanhar numericamente a memória trabalhando passo a passo neste simulador!

Cliquem em t=1 primeiro ou apertem 'Animar':
- Em t=1, a memória anterior começa zerada (h_0 = 0.00). A entrada x_1 = 0.20 multiplica W_{ih} = 1.2 gerando 0.24; passando pela tanh obtemos h_1 = 0.24.
- Cliquem agora em t=2 e t=3: reparem na faixa tracejada roxa na parte inferior da célula! O valor h_1 = 0.24 retorna multiplicado por W_{hh} = 0.6 (+0.14) e soma-se à nova entrada x_2! Em t=3, o estado h_3 = 0.87 já carrega vestígios acumulados de x_1, x_2 e x_3 simultaneamente!

Olhem também o gráfico inferior esquerdo comparando a série bruta x_t (linha azul sólida) com a trajetória da memória h_t (linha roxa tracejada): quando x_t cai abruptamente em t=4 (de 0.85 para 0.30), h_t não despenca de imediato na mesma proporção porque a inércia positiva herdada de h_3 amortece a transição. É literalmente uma memória dinâmica aprendível!`
  },

  // Slide 9: Compartilhamento de Pesos no Tempo
  {
    id: 9,
    type: 'custom',
    title: 'Compartilhamento de Pesos no Tempo (W_ih e W_hh Universais)',
    subtitle: 'A analogia direta com filtros convolucionais e a economia constante de parâmetros',
    component: <TemporalWeightSharingIllustration />,
    notes: `Por que chamamos a RNN de prima temporal da CNN? Este slide deixa a conexão cristalina!

No bloco superior esquerdo lembramos a CNN das Aulas 06 e 07: um único kernel K varre todas as coordenadas espaciais (x, y) da imagem com os mesmos pesos, garantindo invariância translacional no espaço.
No bloco superior direito vemos o exato equivalente na RNN: as mesmas matrizes W_{ih} e W_{hh} varrem todos os instantes t = 1, 2, ..., T! Se um feriado ou pico de consumo acontecer três dias depois, a regra de transição reconhece o padrão imediatamente.

E vejam o impacto prático na contagem de parâmetros na metade inferior do slide, considerando 1 feature de entrada (F=1) e 32 neurônios ocultos (H=32):
- Em uma MLP achatada, passar de uma janela de 12 passos para 1.000 passos multiplica os pesos de 416 para mais de 32 mil — e trava o modelo naquele tamanho fixo!
- Na camada nn.RNN(1, 32), temos exatamente W_{ih}(1×32) + W_{hh}(32×32) + b_{ih}(32) + b_{hh}(32) = 1.120 parâmetros! Seja para uma sequência de 12 meses ou de 1.000 horas, a rede inteira tem rigorosamente os mesmos 1.120 pesos!`
  },

  // Slide 10: Grafo Computacional Desenrolado (Unrolling)
  {
    id: 10,
    type: 'custom',
    title: 'Grafo Computacional Desenrolado no Tempo (Unrolling)',
    subtitle: 'Enxergando a recorrência como uma rede profunda horizontal e os modos Many-to-One / Many-to-Many',
    component: <RNNUnrolledStepDiagram />,
    notes: `Como o autograd do PyTorch consegue calcular derivadas em um grafo que tem um loop fechado sobre si mesmo? Ele desenrola o loop no tempo (Unrolling)!

À esquerda vemos a notação compacta dobrada; à direita vemos o que o PyTorch constrói na memória durante o forward pass de uma janela de 3 passos: uma cadeia horizontal onde a célula se repete em t=1, t=2 e t=3 conectada pelas setas roxas de estado oculto!

Usem os dois botões no topo direito para mostrar à turma a flexibilidade arquitetural desse grafo:
- Em 'Many-to-One (Forecasting)', ignoramos as saídas intermediárias em t=1 e t=2 e conectamos a camada Linear apenas no último estado h_3 para prever o próximo ponto da série — exatamente como fazemos no AirPassengers!
- Em 'Many-to-Many (Por Passo)', emitimos uma predição y_hat em cada instante t=1, 2, 3 — usado em rotulação de sequências, detecção de anomalias por instante ou tradução/áudio.

Reparem na consequência profunda na legenda inferior: se sua janela tiver L = 50 passos temporais, a RNN desenrolada vira uma rede neural de 50 camadas de profundidade!`
  },

  // Slide 11: Algoritmo BPTT (Backpropagation Through Time)
  {
    id: 11,
    type: 'custom',
    title: 'Backpropagation Through Time (BPTT) e o Produtório Jacobiano',
    subtitle: 'Por que retropropagação em sequências multiplica a mesma matriz dezenas de vezes',
    component: <BPTTFormulaIllustration />,
    notes: `E o que acontece quando treinamos uma rede equivalente a 50 camadas profundas usando exatamente a mesma matriz W_{hh} em todas elas? A resposta está na equação do Backpropagation Through Time (BPTT) na tela!

Quando chamamos loss.backward() na perda L_T lá na ponta direita (em laranja), o gradiente precisa viajar de volta pela estrada vermelha da direita para a esquerda — de h_T para h_3, h_2 até chegar em h_1 — para descobrir como os primeiros instantes influenciaram o erro final.

Olhem o termo central sublinhado na fórmula: pela Regra da Cadeia, a cada passo retrocedido multiplicamos pela matriz Jacobiana parcial dh_j / dh_{j-1}, que vale W_{hh} transposta vezes a derivada da tangente hiperbólica (1 - h_j ao quadrado).

Para alcançar um evento que aconteceu k passos atrás, multiplicamos essa matriz por ela mesma T - k vezes seguidas! Esse produtório em cadeia é o coração — e também a grande armadilha numérica — das redes recorrentes clássicas.`
  },

  // Slide 12: Simulador Desvanecimento e Explosão no BPTT
  {
    id: 12,
    type: 'custom',
    title: 'Simulador Interativo: Desvanecimento e Explosão no BPTT',
    subtitle: 'Experimente o efeito exponencial de ||W_hh||, da derivada tanh\' e do Gradient Clipping',
    component: <RNNVanishingGradientSimulator />,
    notes: `Vamos sentir na pele o poder destrutivo de uma potência exponencial usando este simulador!

Observem o estado inicial na tela com T = 16 passos, ||W_hh|| = 0.85 e derivada média da tanh = 0.65: o fator por passo gama vale 0.553. Na ponta direita (t=16, onde nasce a perda), a barra azul-escura está em 100%. Mas conforme o gradiente caminha para a esquerda, cada passo multiplica a barra por 0.55! Quando chegamos em t=1, restou apenas 0.01% do sinal (barras vermelhas mortas)! Os primeiros meses da janela simplesmente não conseguem ensinar nada aos pesos!

Agora cliquem no botão rápido 'Exploding' no canto inferior esquerdo (||W_hh|| = 1.55): o fator por passo passa de 1.0 (gama = 1.395) e as barras laranjas explodem exponencialmente rumo a dezenas ou centenas de vezes, gerando NaN na função de perda! Marquem a caixa 'clip_grad_norm_(max=1.0)' para mostrar como o Gradient Clipping corta imediatamente o topo da explosão!`
  },

  // Slide 13: O Colapso da Memória na Vanilla RNN
  {
    id: 13,
    type: 'custom',
    title: 'O Colapso da Memória de Longo Prazo: Os Dois Regimes Críticos',
    subtitle: 'Por que o Clipping resolve a explosão, mas o desvanecimento exige uma nova arquitetura',
    component: <MemoryCollapseRegimesIllustration />,
    notes: `Este quadro comparativo sintetiza o diagnóstico matemático que guiou décadas de pesquisa em Deep Learning sequencial:

À esquerda temos o Regime 1 (Vanishing Gradients), quando o maior valor singular/autovalor efetivo é menor que 1: como a derivada da tanh é sempre menor ou igual a 1 (e vale quase zero quando o neurônio satura perto de -1 ou +1), o sinal decai exponencialmente — 0.7 elevado a 20 já cai para 0.0008! Na prática, a Vanilla RNN sofre de 'amnésia anterógrada/retrógrada': ela aprende bem dependências curtas de 5 a 10 passos, mas esquece eventos distantes.

À direita temos o Regime 2 (Exploding Gradients), quando o fator passa de 1 — 1.4 elevado a 20 salta para 836! Felizmente, a explosão tem remédio cirúrgico simples em uma linha de PyTorch: torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0), que reescala o vetor de gradientes antes do optimizer.step().

Já para curar o Vanishing Gradient não basta cortar nem reescalar: precisaremos trocar a multiplicação repetida de matrizes por uma rodovia aditiva protegida por portões — exatamente o que faremos com as arquiteturas LSTM e GRU na Aula 12!`
  },

  // Slide 14: Quiz de Fixação
  {
    id: 14,
    type: 'custom',
    title: 'Quiz de Fixação: Séries Temporais, Tensores 3D & Vanilla RNN',
    subtitle: 'Valide os quatro pilares conceituais antes de codificar no Jupyter Notebook',
    component: <SequentialQuizWidget />,
    notes: `Para fechar nossa apresentação com chave de ouro antes de abrirmos o código, vamos resolver juntos estas quatro questões rápidas que cobrem os pontos mais cobrados em projetos e entrevistas:

1. Na Questão 1, reforçamos por que shuffle=True é proibido antes do particionamento temporal: a autocorrelação faria dados futuros vazarem para o treino;
2. Na Questão 2, fixamos a assinatura universal batch_first=True no PyTorch: (Batch_Size, Seq_Len, Features) — como (32, 12, 1) no AirPassengers;
3. Na Questão 3, confirmamos que em tarefas Many-to-One extraímos o último passo temporal output[:, -1, :] (ou h_n[-1]) para alimentar a camada Linear de previsão;
4. E na Questão 4, consolidamos a causa exata do Vanishing Gradient no BPTT: o produtório repetido das matrizes Jacobianas W_{hh}^T · diag(1 - h_j²) ao retroceder no tempo.

Agora vamos partir para o nosso Jupyter Notebook prático da Aula 11 para fatiar o dataset AirPassengers sem vazamento, construir nossos tensores 3D e treinar nossa rede recorrente no PyTorch avaliando MAE, RMSE e WAPE!`
  }
];
