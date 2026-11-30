import React from 'react';
import SupervisedVsAutoencoderIllustration from '../components/interactive/SupervisedVsAutoencoderIllustration';
import { AutoencoderTripartiteFunnel } from '../components/interactive/AutoencoderTripartiteFunnel';
import BottleneckPitfallIllustration from '../components/interactive/BottleneckPitfallIllustration';
import LatentBottleneckSimulator from '../components/interactive/LatentBottleneckSimulator';
import DenseVsConvAutoencoderIllustration from '../components/interactive/DenseVsConvAutoencoderIllustration';
import ConvTransposeFormulaIllustration from '../components/interactive/ConvTransposeFormulaIllustration';
import LatentProjectionPipelineIllustration from '../components/interactive/LatentProjectionPipelineIllustration';
import LatentSpaceVisualizer from '../components/interactive/LatentSpaceVisualizer';
import NormalManifoldIllustration from '../components/interactive/NormalManifoldIllustration';
import ReconstructionErrorFormulaIllustration from '../components/interactive/ReconstructionErrorFormulaIllustration';
import AnomalyThresholdSimulator from '../components/interactive/AnomalyThresholdSimulator';
import ThresholdCalibrationIllustration from '../components/interactive/ThresholdCalibrationIllustration';
import AutoencoderQuizWidget from '../components/interactive/AutoencoderQuizWidget';

export const slidesData = [
  // Slide 1: Capa
  {
    id: 1,
    type: 'title',
    title: 'Autoencoders Convolucionais, Espaço Latente & Detecção de Anomalias',
    subtitle: 'Aula 09 — Compressão Auto-Supervisionada, ConvTranspose2d e Gabarito do Estudo de Caso 2',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas | Graduação Faculdade Infnet',
    notes: `Olá a todos e sejam muito bem-vindos à nossa nona aula de Redes Neurais Profundas!

Até a Aula 08, treinamos modelos supervisionados em que cada imagem já vinha acompanhada de um rótulo explícito — seja a classe do terreno no EuroSAT ou a idade exata no UTKFace. Mas o que fazemos na vida real quando temos milhares de imagens médicas ou industriais sem rótulo nenhum, ou quando os defeitos e parasitas são raros demais para treinar um classificador equilibrado?

Hoje vamos dominar o aprendizado auto-supervisionado com Autoencoders Convolucionais. Vamos construir a arquitetura em ampulheta (Encoder, Bottleneck e Decoder), entender como a camada nn.ConvTranspose2d reconstrói imagens, auditar o espaço latente com PCA e t-SNE, e usar o erro de reconstrução MSE como detector de anomalias — cobrindo 100% do gabarito conceitual e prático do Estudo de Caso 2 da disciplina. Vamos direto ao primeiro conceito!`
  },

  // Slide 2: Supervisionado vs Auto-Supervisionado
  {
    id: 2,
    type: 'custom',
    title: 'Supervisionado (X → y) vs. Auto-Supervisionado (X → X̂)',
    subtitle: 'Usando a própria imagem de entrada como alvo gratuito de otimização',
    component: <SupervisedVsAutoencoderIllustration />,
    notes: `Observem os dois fluxos lado a lado na tela.

À esquerda, temos o paradigma supervisionado clássico das Aulas 01 a 08: a imagem X entra na rede, gera uma predição y_hat e depende obrigatoriamente de um rótulo humano externo y para calcular a perda. Na medicina ou na indústria, rotular dezenas de milhares de lâminas de sangue exige médicos especialistas, custa caro e ainda deixa o modelo cego a defeitos inéditos que não estavam nas classes de treino.

À direita, vemos a virada de chave do Autoencoder: eliminamos o rótulo externo definindo o alvo igual à própria entrada (y = X)! A imagem atravessa um funil que comprime e depois reconstrói uma imagem X_hat do mesmo tamanho. A função de perda MSE compara pixel a pixel a saída X_hat com a entrada original X. Não precisamos de nenhuma anotação manual para treinar!`
  },

  // Slide 3: Estrutura Tripartida
  {
    id: 3,
    type: 'custom',
    title: 'Arquitetura Tripartida: Encoder, Bottleneck (Z) e Decoder',
    subtitle: 'A geometria de ampulheta que obriga a rede a extrair apenas o essencial',
    component: <AutoencoderTripartiteFunnel />,
    notes: `Por que um Autoencoder não aprende simplesmente a copiar cada pixel da entrada para a saída como um comando Ctrl+C / Ctrl+V? Por causa do formato de ampulheta que vocês veem neste diagrama!

A arquitetura é dividida em três blocos inseparáveis:
1. O Encoder (em azul) recebe uma imagem 1 por 64 por 64 — isto é, 4.096 pixels — e reduz gradualmente a resolução espacial com camadas Conv2d e MaxPool2d.
2. No centro mora o coração do modelo: o Bottleneck ou Espaço Latente Z (em roxo). Aqui esmagamos os 4.096 valores originais em um vetor minúsculo de apenas 32 números — uma taxa de compressão de 128 para 1!
3. O Decoder (em verde) recebe exclusivamente esses 32 números e precisa reconstruir os 4.096 pixels originais usando camadas de expansão espacial e ativação Sigmoid no final para manter os pixels entre 0 e 1.

Como Dim(Z) é muito menor que Dim(X), a rede é forçada a jogar o ruído fora e guardar em Z apenas um resumo semântico enxuto da anatomia da imagem.`
  },

  // Slide 4: Falso Bottleneck (Estudo de Caso 2)
  {
    id: 4,
    type: 'custom',
    title: 'O Falso Bottleneck: Expansão vs. Compressão (Estudo de Caso 2)',
    subtitle: 'Diagnosticando a falha arquitetural das Questões 1, 2 e 3 do CellAutoencoder',
    component: <BottleneckPitfallIllustration />,
    notes: `Prestem muita atenção neste slide, porque ele resolve diretamente as Questões 1, 2 e 3 do Estudo de Caso 2!

No painel esquerdo, vamos fazer a conta exata do modelo CellAutoencoder criado pelo engenheiro do caso:
- A imagem de entrada em escala de cinza tem 1 canal de 64 por 64 pixels: 1 × 64 × 64 = 4.096 valores.
- O Encoder dele aplicou duas convoluções com MaxPool2d(2), entregando no final um tensor de 32 canais de 16 por 16: 32 × 16 × 16 = 8.192 valores!

Perceberam o absurdo matemático? Em vez de comprimir, o suposto 'bottleneck' tem o DOBRO do tamanho da entrada (8.192 contra 4.096, razão de 2x de expansão)! Sem restrição de capacidade, a rede aprende uma função quase identidade: ela passa os pixels locais adiante e consegue reconstruir bem tanto células saudáveis (erro 0.0261) quanto células parasitadas (erro 0.0308). Por isso as duas médias ficaram coladas e o Recall desabou para 37%!

No painel direito está a nossa arquitetura corrigida: adicionamos mais estágios convolucionais até 4 por 4 e um gargalo denso nn.Linear fechando Z entre 32 e 64 dimensões (compressão real de 64x a 128x). Agora o modelo só tem espaço para memorizar a geometria de células saudáveis e falha fortemente diante do parasita!`
  },

  // Slide 5: Simulador Interativo Bottleneck
  {
    id: 5,
    type: 'custom',
    title: 'Simulador Interativo: Dimensão Latente (Z) e Fidelidade',
    subtitle: 'Explore na prática o equilíbrio entre sub-representação, gargalo ideal e cópia cega',
    component: <LatentBottleneckSimulator />,
    notes: `Vamos experimentar esse fenômeno ao vivo no simulador!

Testem os três regimes principais usando os botões rápidos ou arrastando o controle deslizante:
1. Quando colocamos Z = 4 (compressão extrema de 1024:1), falta capacidade até para descrever uma célula saudável: a reconstrução sai borrada e o erro MSE sobe para todo mundo, atrapalhando a separação.
2. Quando subimos para Z = 32 ou Z = 64 (gargalo ideal), vejam o que acontece na amostra da célula com parasita: a célula saudável de fundo é reconstruída com nitidez, mas a mancha roxa/vermelha do parasita desaparece na saída X_hat! Essa diferença entre entrada e saída faz o MSE da anomalia disparar.
3. Já quando levamos Z para 1024 (falso gargalo), a rede tem folga de sobra e copia inclusive o parasita ou a trinca da peça, destruindo o poder de detecção de anomalias.`
  },

  // Slide 6: Autoencoder Denso vs Convolucional
  {
    id: 6,
    type: 'custom',
    title: 'Autoencoder Denso (MLP) vs. Convolucional (Conv2d)',
    subtitle: 'Por que preservar a topologia 2D economiza 12× em parâmetros e evita borrões',
    component: <DenseVsConvAutoencoderIllustration />,
    notes: `No nosso notebook prático, implementamos primeiro um Autoencoder Denso (MLP) e logo em seguida um ConvAutoencoder para comparar ambos no mesmo dataset.

À esquerda, vemos o problema da MLP: somos obrigados a achatar a imagem com nn.Flatten() em um tripa 1D de 784 números. Isso destrói completamente a noção de vizinhança entre pixels acima, abaixo e ao lado, além de explodir a quantidade de pesos — cerca de 550 mil parâmetros apenas para imagens pequenas de 28 por 28, gerando reconstruções esfumaçadas.

À direita, o ConvAutoencoder preserva os tensores 2D do início ao fim: o Encoder usa filtros compartilhados nn.Conv2d para extrair bordas e texturas locais com apenas ~45 mil parâmetros (12 vezes mais leve!), comprime no gargalo Z e reconstrói bordas muito mais nítidas no Decoder.`
  },

  // Slide 7: Convolução Transposta
  {
    id: 7,
    type: 'custom',
    title: 'Convolução Transposta (nn.ConvTranspose2d) e Upsampling',
    subtitle: 'A mecânica matemática que multiplica a resolução espacial no Decoder',
    component: <ConvTransposeFormulaIllustration />,
    notes: `Como o Decoder faz o caminho inverso do MaxPool2d e dobra o tamanho espacial da imagem? Usando a camada nn.ConvTranspose2d do PyTorch!

Vejam a equação no topo: H_out = (H_in - 1) × S - 2P + K. Se entrarmos com um mapa 16 por 16 usando stride S = 2, padding P = 0 e kernel K = 2, obtemos (16 - 1)×2 + 2 = 32! Em duas camadas dessas, saímos de 16×16 para 32×32 e de 32×32 para 64×64.

No diagrama matricial à esquerda, fica fácil visualizar sem mistério: cada valor da matriz 2×2 (a, b, c, d) multiplica o filtro aprendido W de tamanho 2×2 e carimba um bloco correspondente na saída 4×4, com passos de tamanho 2. Diferente de uma interpolação fixa, os pesos w_11 a w_22 são aprendidos via Backpropagation!

E fica uma dica valiosa de engenharia no quadro verde à direita: sempre usem tamanho de kernel K divisível pelo stride S (como K=2, S=2 ou K=4, S=2, P=1), ou combinem nn.Upsample(scale_factor=2) seguido de nn.Conv2d. Quando usamos kernel ímpar com stride par (ex: K=3, S=2), os filtros se sobrepõem de maneira desigual e criam aquele famoso artefato quadriculado de tabuleiro de xadrez.`
  },

  // Slide 8: Pipeline PCA e t-SNE
  {
    id: 8,
    type: 'custom',
    title: 'Auditoria do Espaço Latente com PCA e t-SNE',
    subtitle: 'Projetando vetores de 32 dimensões em um mapa 2D para inspecionar o aprendizado',
    component: <LatentProjectionPipelineIllustration />,
    notes: `Este diagrama responde em cheio à Questão 5 do Estudo de Caso 2: o engenheiro treinou o modelo e nunca olhou para dentro do espaço latente Z!

Como um vetor Z tem 32 ou 64 dimensões, não conseguimos plotá-lo diretamente em um gráfico X e Y. Por isso seguimos este pipeline de 4 etapas em modo model.eval():
1. Pegamos imagens de teste (normais e anômalas);
2. Passamos apenas pelo Encoder (z = model.encoder(x)), descartando o Decoder temporariamente;
3. Aplicamos um algoritmo de redução dimensional — PCA (projeção linear rápida) ou t-SNE / UMAP (projeção não-linear que preserva vizinhanças locais) — reduzindo de 32 colunas para apenas 2 coordenadas (z_x, z_y);
4. Plotamos o gráfico de dispersão 2D pintando cada ponto pela sua classe verdadeira apenas para auditoria visual!

Em um Autoencoder saudável, as células normais formam uma nuvem compacta e bem organizada, enquanto as células parasitadas caem isoladas na periferia. No Caso 2, a ausência dessa visualização escondeu o fato de que células normais e infectadas estavam completamente misturadas dentro do falso gargalo!`
  },

  // Slide 9: Visualizador t-SNE
  {
    id: 9,
    type: 'custom',
    title: 'Simulador Interativo: Agrupamentos e Outliers no t-SNE 2D',
    subtitle: 'Compare a geometria dos clusters normais e das anomalias nos três regimes de Z',
    component: <LatentSpaceVisualizer />,
    notes: `Cliquem nos três botões superiores do simulador para enxergar exatamente o que esperaríamos ver no relatório de auditoria do t-SNE:

- Em 'Ideal (Z = 32)', notem como a rede agrupou espontaneamente os padrões normais em ilhas coesas (azul e verde) sem nunca ter recebido rótulos no treino! E reparem nos marcadores vermelhos com X: as anomalias caem longe dos clusters normais, em regiões vazias do mapa.
- Em 'Curto (Z = 2)', o funil é tão apertado que esmaga todas as classes e anomalias umas sobre as outras no centro.
- Em 'Sem Gargalo (Z = 8.192)', reproduzimos a falha do Estudo de Caso 2: como não houve compressão, os vetores guardam pixels brutos espalhados sem estrutura semântica, misturando completamente anomalias e dados saudáveis.`
  },

  // Slide 10: Hipótese da Variedade Normal
  {
    id: 10,
    type: 'custom',
    title: 'A Hipótese da Variedade Normal (Treino Só com Saudáveis)',
    subtitle: 'Por que o Decoder "apaga" o parasita e transforma o resíduo em um alarme',
    component: <NormalManifoldIllustration />,
    notes: `Aqui conectamos a geometria do espaço latente à detecção prática de anomalias em lâminas de malária ou inspeção industrial.

A regra de ouro é: durante o treinamento, mostramos ao Autoencoder EXCLUSIVAMENTE imagens normais (100% saudáveis). O gargalo Z e o Decoder se tornam especialistas em desenhar células saudáveis — o que chamamos de Variedade Normal (Normal Manifold).

Na faixa verde superior (Cenário A), entra uma célula saudável no teste: o Encoder codifica sem dificuldade, o Decoder reconstrói uma célula quase idêntica e o mapa de resíduo |X - X_hat|² dá quase zero (MSE = 0.014, abaixo do limiar tau).

Na faixa laranja inferior (Cenário B), entra uma célula com o parasita da malária! O gargalo Z restrito não possui 'vocabulário' para codificar aquela mancha escura inédita. Então o Decoder reconstrói o que ele sabe fazer: uma célula limpa sem parasita! Quando subtraímos a entrada com parasita da saída limpa, o mapa residual explode exatamente em cima da lesão, gerando MSE alto (0.052 > tau) e disparando o alarme de anomalia!`
  },

  // Slide 11: Fórmula Erro MSE
  {
    id: 11,
    type: 'custom',
    title: 'Escore de Anomalia por Erro MSE Pixel a Pixel',
    subtitle: 'Calculando o erro individual por amostra em PyTorch sem misturar o batch',
    component: <ReconstructionErrorFormulaIllustration />,
    notes: `Vamos conferir a matemática exata e o detalhe de implementação em PyTorch para não errar no código!

Para cada imagem x de teste, o escore escalar de anomalia e(x) é a média das diferenças quadráticas entre cada pixel original x_{c,i,j} e o pixel reconstruído x_hat_{c,i,j} ao longo dos canais C, altura H e largura W.

Vejam o exemplo numérico 3 por 3 abaixo: todos os pixels normais ao redor valiam 0.1 ou 0.2 e foram reconstruídos perfeitamente com erro zero. Já o pixel central anômalo valia 0.9, mas o Decoder reconstruiu o valor normal esperado de 0.2. A diferença ao quadrado dá (0.9 - 0.2)² = 0.49, puxando a média e(x) para cima!

Atenção ao detalhe técnico em PyTorch: nn.MSELoss() padrão tira uma média única do batch inteiro! Na hora de detectar anomalias precisamos de UM escore por imagem, usando ((x - x_hat) ** 2).mean(dim=(1, 2, 3)) ou nn.MSELoss(reduction='none') seguido de mean nas dimensões espaciais.`
  },

  // Slide 12: Simulador de Thresholds
  {
    id: 12,
    type: 'custom',
    title: 'Simulador Interativo: Distribuições de Erro e Threshold (τ)',
    subtitle: 'Reproduzindo os números reais do Estudo de Caso 2 e o impacto nos Falsos Negativos',
    component: <AnomalyThresholdSimulator />,
    notes: `Este simulador plota em escala real as duas curvas de erro reportadas no Estudo de Caso 2: em azul, as 500 células normais (média 0.0261, desvio 0.0038); em vermelho, as 500 células parasitadas (média 0.0308, desvio 0.0049).

Cliquem primeiro no botão 'Ingênuo μ+2σ (τ = 0.0325)': reparem onde cai a linha tracejada! O limiar 0.0325 ficou ACIMA da própria média das células parasitadas (0.0308)! Toda a imensa área sombreada em rosa à esquerda da linha roxa representa pacientes com malária classificados erroneamente como saudáveis — mais de 300 Falsos Negativos e um Recall desastroso perto de 37%!

Agora cliquem em 'Triagem Clínica (τ = 0.0265)' ou 'Recall ≥ 95% (τ = 0.0230)' e movam o slider: ao puxar o limiar para a esquerda, encolhemos drasticamente a área rosa de Falsos Negativos e elevamos o Recall acima de 90%–95%. Pagamos o preço de mais Falsos Positivos (exames normais enviados para revisão humana no microscópio), o que em triagem médica é infinitamente mais seguro do que mandar um paciente infectado para casa sem tratamento!`
  },

  // Slide 13: Calibração Clínica de Threshold
  {
    id: 13,
    type: 'custom',
    title: 'Por Que μ + 2σ no Treino Falha vs. Curvas ROC / PR na Validação',
    subtitle: 'Estratégia robusta de seleção de limiar para responder à Questão 4 do Estudo de Caso 2',
    component: <ThresholdCalibrationIllustration />,
    notes: `Sistematizando a resposta completa da Questão 4 do Estudo de Caso 2: por que a fórmula tau = media(train) + 2 * std(train) é tecnicamente indefensável para triagem clínica?

Por três motivos concretos mostrados à esquerda:
1. Ela assume que os erros MSE seguem uma distribuição Gaussiana simétrica perfeita, quando erros quadráticos são sempre positivos e costumam ter cauda longa à direita;
2. Ela foi estimada nos próprios dados vistos no treino (onde o modelo já está otimizado e tem perda menor do que em dados novos);
3. Principalmente: como o treino só tem células saudáveis, essa regra fixa arbitrariamente ~2,3% a 5% de alarme falso nas saudáveis SEM OLHAR onde estão os erros das células parasitadas nem o custo vital dos Falsos Negativos!

Qual é o protocolo correto mostrado à direita?
Mantemos o treino do Autoencoder 100% não-supervisionado (apenas saudáveis), mas reservamos um conjunto de VALIDAÇÃO MISTO contendo células saudáveis e um pequeno lote rotulado de células parasitadas. Calculamos os erros e(x) na validação, traçamos a curva ROC e a curva Precision-Recall, escolhemos o limiar tau* que garante a Sensibilidade clínica exigida (ex: Recall >= 95%), travamos esse tau* e só então avaliamos uma única vez no conjunto de Teste isolado!`
  },

  // Slide 14: Quiz de Fixação
  {
    id: 14,
    type: 'custom',
    title: 'Quiz de Fixação: Autoencoders, Espaço Latente & Estudo de Caso 2',
    subtitle: 'Consolide os quatro pilares diagnósticos antes de partir para o Jupyter Notebook',
    component: <AutoencoderQuizWidget />,
    notes: `Para encerrar nossa apresentação e aquecer os motores para o código, vamos responder juntos a estas quatro questões de revisão rápida que sintetizam toda a aula e o Estudo de Caso 2:

1. O diagnóstico matemático do falso bottleneck (8.192 valores > 4.096 pixels de entrada = expansão de 2x);
2. A superioridade estrutural e de parâmetros do ConvAutoencoder sobre a MLP achatada;
3. O papel do t-SNE/PCA na auditoria de clusters normais vs. anomalias isoladas;
4. A calibração correta do limiar tau via curvas ROC e Precision-Recall em validação mista focada em alto Recall clínico.

Agora vamos abrir o nosso Jupyter Notebook prático para treinar o Autoencoder Denso e o ConvAutoencoder no PyTorch, projetar o espaço latente com t-SNE e construir nosso detector completo de anomalias com curvas ROC e PR!`
  }
];
