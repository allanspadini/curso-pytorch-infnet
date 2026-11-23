import React from 'react';
import AgeRegressionStudyIllustration from '../components/interactive/AgeRegressionStudyIllustration';
import CNNRegressionHeadIllustration from '../components/interactive/CNNRegressionHeadIllustration';
import OptimizerLandscapeIllustration from '../components/interactive/OptimizerLandscapeIllustration';
import LROptimizerSimulator from '../components/interactive/LROptimizerSimulator';
import SchedulerComparisonIllustration from '../components/interactive/SchedulerComparisonIllustration';
import GradientNormFormulaIllustration from '../components/interactive/GradientNormFormulaIllustration';
import GradientFlowSimulator from '../components/interactive/GradientFlowSimulator';
import GradientClippingIllustration from '../components/interactive/GradientClippingIllustration';
import TrainingDiagnosticsWidget from '../components/interactive/TrainingDiagnosticsWidget';
import TensorBoardDeepDiveIllustration from '../components/interactive/TensorBoardDeepDiveIllustration';
import TensorBoardCheckpointIllustration from '../components/interactive/TensorBoardCheckpointIllustration';
import OptunaSearchIllustration from '../components/interactive/OptunaSearchIllustration';
import QuizWidget from '../components/interactive/QuizWidget';

export const slidesData = [
  // Slide 1: Capa
  {
    id: 1,
    type: 'title',
    title: 'Otimização Avançada, Diagnóstico de Gradientes e TensorBoard',
    subtitle: 'Aula 08 — Regressão em Imagens (UTKFace/Kaggle), AdamW, Schedulers e Observabilidade',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas | Graduação Faculdade Infnet',
    notes: `Olá a todos e sejam muito bem-vindos à nossa oitava aula de Redes Neurais Profundas!

Na Aula 07, construímos uma CNN para classificar imagens RGB 64 por 64 de satélite do EuroSAT em 10 categorias. Hoje daremos o próximo passo na engenharia de Deep Learning resolvendo um problema prático com um dataset direto do Kaggle e muito simples de preparar: estimar a idade facial (em anos) a partir de fotos de rostos já recortados do dataset UTKFace — uma tarefa de regressão contínua em imagens!

Como o pré-processamento do UTKFace reaproveita exatamente a mesma receita de torchvision.transforms que vocês já dominaram na Aula 07, vamos dedicar o nosso foco principal ao assunto central desta aula: dominar o TensorBoard (SummaryWriter) para auditar experimentos em tempo real, além de comparar AdamW vs. SGD, configurar ReduceLROnPlateau, diagnosticar a norma dos gradientes, aplicar Gradient Clipping, salvar checkpoints com state_dict e buscar hiperparâmetros com Optuna. Vamos começar!`
  },

  // Slide 2: Problema Real UTKFace (Kaggle)
  {
    id: 2,
    type: 'custom',
    title: 'Caso Prático (Kaggle): Estimativa de Idade Facial (UTKFace)',
    subtitle: 'Regressão contínua em imagens RGB já recortadas — pré-processamento simples para focar no treinamento',
    component: <AgeRegressionStudyIllustration />,
    notes: `Para focar nossa energia na otimização e principalmente no uso profissional do TensorBoard, escolhemos um dataset do Kaggle muito direto e limpo: o UTKFace.

Ele traz 23.708 fotografias coloridas (200 por 200 pixels) de rostos humanos já centralizados e recortados, com idades variando de 1 a 116 anos (média em torno de 33 anos). Aplicações reais incluem verificação etária em plataformas digitais (KYC), análise demográfica anônima em varejo e controle de acesso.

O melhor de tudo é a simplicidade do preparo dos dados:
1. Baixamos em uma única linha com kagglehub.dataset_download, sem precisar de chaves de API nem decodificar formatos complexos;
2. A idade de cada pessoa já vem no próprio nome do arquivo (por exemplo, 32_0_2_...jpg significa 32 anos) — basta um split("_")[0];
3. Aplicamos exatamente o mesmo torchvision.transforms da Aula 07 (redimensionamento para 64 por 64, espelhamento horizontal e normalização);
4. Como cada imagem representa uma pessoa diferente, fazemos um train_test_split padrão (70% treino, 15% validação e 15% teste). No notebook, usaremos uma amostra rápida de 6.000 imagens para rodar em poucos minutos mesmo em CPU!`
  },

  // Slide 3: Cabeça de Regressão Visual
  {
    id: 3,
    type: 'custom',
    title: 'Da Classificação (Aula 07) à Regressão Visual (AgeCNN)',
    subtitle: 'Reaproveitando o pipeline de imagens da Aula 07 e trocando apenas a cabeça de saída',
    component: <CNNRegressionHeadIllustration />,
    notes: `Como transformamos uma CNN classificadora como a EuroSATCNN da Aula 07 em uma CNN regressora como a nossa AgeCNN?

Na parte superior do diagrama, relembramos a Aula 07: o backbone entrega um vetor para nn.Linear(256, 10) e a CrossEntropyLoss aplica Softmax para prever uma das 10 classes.

Na faixa do meio, vemos a regressão visual da Aula 08: após os 3 blocos convolucionais, aplicamos AdaptiveAvgPool2d(4, 4) para compactar o mapa espacial, e fechamos com nn.Linear(128, 1) SEM nenhuma função de ativação na última camada! Se colocássemos Sigmoid ou ReLU na saída, limitaríamos ou cortaríamos a escala de idades. Treinamos com nn.MSELoss() e avaliamos em unidades claras: MAE (erro médio em anos), RMSE e R².

E nos cartões inferiores está a nossa grande vantagem didática: o pré-processamento é a mesma receita da Aula 07 com torchvision.transforms, deixando todo o protagonismo para o treinamento, o diagnóstico e o TensorBoard!`
  },

  // Slide 4: Paisagem de Otimizadores
  {
    id: 4,
    type: 'custom',
    title: 'A Física dos Otimizadores: SGD, Momentum e AdamW',
    subtitle: 'Como inércia e taxas adaptativas vencem vales estreitos na superfície de perda',
    component: <OptimizerLandscapeIllustration />,
    notes: `Superfícies de perda reais em redes convolucionais formam ravinas estreitas: íngremes nas paredes laterais e suaves ao longo do fundo do vale.

No gráfico à esquerda, observamos três trajetórias saindo do mesmo ponto inicial:
Em laranja, o SGD puro dá passos proporcionais ao gradiente atual em todas as direções, ficando preso em um zigue-zague entre as paredes da ravina.
Em azul, o SGD com Momentum acumula uma variável de velocidade v = β·v + ∇L: como uma bola pesada descendo a ladeira, os empurrões laterais opostos se cancelam e a velocidade na direção do mínimo acelera!
Em verde, o AdamW combina médias móveis do gradiente (1ª ordem) e de sua variância (2ª ordem) para dar a cada peso sua própria taxa efetiva. Além disso, o AdamW corrige o Adam clássico ao desacoplar o Weight Decay diretamente na atualização dos pesos, gerando melhor generalização.`
  },

  // Slide 5: Simulador Interativo LR & Schedulers
  {
    id: 5,
    type: 'custom',
    title: 'Simulador Interativo: Agendadores de Taxa de Aprendizado',
    subtitle: 'Compare como diferentes políticas de LR afetam a velocidade e o refinamento da perda',
    component: <LROptimizerSimulator />,
    notes: `Manter a taxa de aprendizado constante do começo ao fim é como tentar estacionar um carro a 100 km/h: você atravessa o mapa rápido no início, mas quando chega perto da vaga, fica passando direto do ponto mínimo.

Neste simulador interativo, experimentem alternar entre LR Constante, StepLR, Cosine + Warmup, OneCycleLR e ReduceLROnPlateau. Observem como a curva vermelha da taxa constante estagna em um erro mais alto, enquanto os agendadores reduzem o passo gradualmente para que o otimizador pouse com precisão no fundo do vale.`
  },

  // Slide 6: StepLR vs ReduceLROnPlateau
  {
    id: 6,
    type: 'custom',
    title: 'StepLR vs. ReduceLROnPlateau',
    subtitle: 'Decaimento programado por época vs. decaimento reativo guiado pela validação',
    component: <SchedulerComparisonIllustration />,
    notes: `No PyTorch, dois agendadores são fundamentais no dia a dia de treinamento:

À esquerda, temos o StepLR: ele funciona como um despertador programado. Se definirmos step_size=10 e gamma=0.5, a cada 10 épocas ele reduz a taxa de aprendizado pela metade, independente do que esteja acontecendo na curva de perda.

À direita, temos o ReduceLROnPlateau: ele é reativo e inteligente. A cada época passamos scheduler.step(val_loss). Enquanto o erro de validação estiver caindo, ele mantém a taxa de aprendizado para aproveitar o ritmo. Assim que a perda estagna por um número de épocas definido em patience (por exemplo, patience=2), ele detecta o platô e divide a taxa de aprendizado pela metade, destravando imediatamente uma nova queda do erro.`
  },

  // Slide 7: Norma dos Gradientes
  {
    id: 7,
    type: 'custom',
    title: 'Termômetro da Norma dos Gradientes (||∇L||₂)',
    subtitle: 'Medindo em um único número a intensidade das atualizações durante a retropropagação',
    component: <GradientNormFormulaIllustration />,
    notes: `Como saber se uma rede neural está aprendendo de forma saudável ou prestes a explodir numericamente? Calculando a Norma L2 total dos gradientes logo após o loss.backward().

A fórmula no topo combina as derivadas parciais de todos os tensores treináveis em um único número escalar positivo: o comprimento total do vetor gradiente.

Abaixo, o termômetro mostra três faixas práticas de diagnóstico:
- Se ||∇L||₂ cair abaixo de 10⁻⁴ (Vanishing Gradients), o sinal morreu antes de alcançar as primeiras camadas convolucionais.
- Entre 0.1 e 3.0 temos a faixa saudável de aprendizado estável (lembrando que em regressão com valores altos, como idades de 1 a 116 anos, os primeiros passos podem começar maiores e depois cair).
- Se disparar de forma descontrolada (Exploding Gradients), um único batch ruidoso pode catapultar os pesos e produzir NaN na função de perda!`
  },

  // Slide 8: Simulador Interativo Fluxo de Gradiente
  {
    id: 8,
    type: 'custom',
    title: 'Simulador Interativo: Fluxo de Gradientes por Camada',
    subtitle: 'Inspecione como inicialização e normalização preservam o sinal da saída até a Conv1',
    component: <GradientFlowSimulator />,
    notes: `Neste simulador interativo, olhamos por dentro da rede camada por camada, da cabeça de regressão (L8) até a entrada RGB (L1), seguindo a direção do Backpropagation.

Cliquem nos botões superiores para comparar:
Com pesos zerados, todas as derivadas colapsam. Com derivadas menores que 1 (Vanishing), a multiplicação em cadeia apaga o sinal antes de chegar às camadas iniciais. Com derivadas maiores que 1 (Exploding), o valor cresce exponencialmente. Já com inicialização Kaiming (He) ajustada à ReLU e BatchNorm2d, a magnitude permanece equilibrada em todas as camadas.`
  },

  // Slide 9: Gradient Clipping
  {
    id: 9,
    type: 'custom',
    title: 'Gradient Clipping: Contendo Explosões sem Mudar a Direção',
    subtitle: 'Reescalamento radial do vetor gradiente com torch.nn.utils.clip_grad_norm_',
    component: <GradientClippingIllustration />,
    notes: `Quando uma taxa de aprendizado agressiva ou um lote atípico provoca um pico na norma do gradiente — exatamente como veremos no Experimento 2 do notebook —, usamos uma ferramenta cirúrgica: o Gradient Clipping por norma global.

Observem a geometria no gráfico à esquerda: em vez de cortar cada derivada individualmente (o que distorceria a direção do passo, como mostra a linha cinza), o PyTorch calcula a norma total ||g||₂. Se ela passar do raio seguro max_norm, todo o vetor é multiplicado pelo fator max_norm / ||g||₂.

Resultado: o vetor encolhe exatamente até a borda do círculo verde preservando 100% do ângulo original de descida! E atenção à ordem obrigatória à direita: sempre depois de loss.backward() e antes de optimizer.step().`
  },

  // Slide 10: Painel Interativo de Diagnóstico
  {
    id: 10,
    type: 'custom',
    title: 'Painel Interativo de Diagnóstico de Treinamento',
    subtitle: 'Experimente o impacto conjunto de BatchNorm2d, Dropout e Gradient Clipping',
    component: <TrainingDiagnosticsWidget />,
    notes: `Este painel simula o conjunto de diagnósticos que vocês acompanharão no notebook da Aula 08 e nos relatórios dos Projetos 1 e 2.

Testem desligar a normalização para observar o surgimento de picos na norma dos gradientes e na perda de validação. Em seguida, desliguem o Dropout para enxergar o afastamento progressivo entre a curva azul de treino e a curva laranja tracejada de validação (Overfitting). Por fim, ativem BatchNorm2d, Dropout e Clip Norm para restaurar um treinamento suave e com ótima generalização.`
  },

  // Slide 11: Protagonista TensorBoard — Anatomia do SummaryWriter
  {
    id: 11,
    type: 'custom',
    title: 'TensorBoard na Prática: Anatomia do SummaryWriter',
    subtitle: 'Como organizar subpastas em runs/ e explorar as 5 abas principais de auditoria',
    component: <TensorBoardDeepDiveIllustration />,
    notes: `Chegamos ao grande protagonista da Aula 08: o TensorBoard! Nenhum engenheiro de Deep Learning treina redes sérias olhando apenas números soltos no terminal.

À esquerda do diagrama, vemos a regra de ouro de organização: criamos uma pasta raiz (runs/aula08_utkface/) e cada experimento escreve em sua própria subpasta usando SummaryWriter(log_dir=...). Assim, podemos abrir todos juntos e sobrepor curvas no mesmo gráfico!

À direita, conhecemos os cinco painéis que vamos popular passo a passo no notebook:
1. IMAGES: enviamos um mosaico de rostos reais com make_grid e add_image para confirmar que a desnormalização está correta, além de figuras de dispersão via add_figure;
2. GRAPHS: enviamos a topologia da AgeCNN com add_graph para inspecionar cada bloco convolucional e linear;
3. SCALARS: comparamos Loss, MAE em anos, R², Learning Rate e GradNorm época a época entre SGD, Momentum e AdamW;
4. HISTOGRAMS: observamos se os pesos e gradientes de conv1 evoluem sem colapsar;
5. HPARAMS: cruzamos automaticamente combinações de hiperparâmetros com a métrica final de validação.`
  },

  // Slide 12: Comparação de Runs no TensorBoard + Checkpoint via state_dict
  {
    id: 12,
    type: 'custom',
    title: 'Comparação de Runs no TensorBoard & Checkpoint via state_dict',
    subtitle: 'Unindo observabilidade entre experimentos e persistência segura do melhor modelo',
    component: <TensorBoardCheckpointIllustration />,
    notes: `Agora conectamos o monitoramento do TensorBoard ao salvamento seguro do modelo em produção.

À esquerda, observamos como o painel do TensorBoard exibe múltiplas runs lado a lado: enquanto uma configuração instável oscila ou estagna (tracejado laranja), a curva verde da AgeCNN com AdamW e ReduceLROnPlateau cai suavemente, acompanhada pelos gráficos de GradNorm, histogramas e dispersão Real vs. Predito.

À direita, conectamos a validação ao salvamento do melhor modelo: somente quando val_loss bate o recorde mínimo gravamos model.state_dict() em age_cnn_best.pt. No teste cego, instanciamos uma AgeCNN limpa, carregamos com torch.load(..., weights_only=True) e colocamos em model.eval() antes de avaliar nos rostos de teste.`
  },

  // Slide 13: Optuna
  {
    id: 13,
    type: 'custom',
    title: 'Busca Bayesiana de Hiperparâmetros com Optuna',
    subtitle: 'Explorando espaços contínuos com TPE, podando com MedianPruner e registrando no TensorBoard',
    component: <OptunaSearchIllustration />,
    notes: `Mesmo dominando AdamW, Schedulers, Clipping e TensorBoard, como escolher a melhor combinação entre taxa de aprendizado, weight decay, dropout, largura de canais e limite de clipping?

Testar todas as combinações em grade (Grid Search) desperdiça GPU em regiões ruins. O Optuna resolve isso em duas frentes mostradas no diagrama:
Primeiro, o amostrador Bayesiano TPE aprende com os trials anteriores e concentra os novos testes perto das combinações que deram menor MAE de validação em anos.
Segundo, o MedianPruner acompanha o MAE época a época e interrompe antecipadamente qualquer trial claramente inferior à mediana, investindo computação apenas nos modelos promissores. Ao final, ainda registramos o melhor conjunto encontrado direto na aba HPARAMS do TensorBoard!`
  },

  // Slide 14: Quiz de Fixação
  {
    id: 14,
    type: 'custom',
    title: 'Quiz de Fixação: Regressão Visual, Otimização & TensorBoard',
    subtitle: 'Consolide os conceitos-chave antes de executar o notebook passo a passo',
    component: <QuizWidget />,
    notes: `Para fechar nossa aula, respondam juntos a estas quatro perguntas práticas:
1. Como adaptar a saída da CNN para regressão no UTKFace e organizar múltiplos experimentos comparáveis no TensorBoard (subpastas dentro de runs/);
2. A diferença matemática entre Adam e AdamW;
3. A preservação de direção no clip_grad_norm_;
4. A combinação correta entre ReduceLROnPlateau e salvamento seguro via state_dict.

Agora vamos ao notebook para acompanhar cada célula curta, clara e didática rodando passo a passo e abrir o TensorBoard ao vivo!`
  }
];
