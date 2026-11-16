import React from 'react';
import TensorChannelsComparison from '../components/interactive/TensorChannelsComparison';
import RGBChannelsVisualizer from '../components/interactive/RGBChannelsVisualizer';
import MultichannelConvIllustration from '../components/interactive/MultichannelConvIllustration';
import TransformsPipelineIllustration from '../components/interactive/TransformsPipelineIllustration';
import DataAugmentationIllustration from '../components/interactive/DataAugmentationIllustration';
import ImageNetNormIllustration from '../components/interactive/ImageNetNormIllustration';
import ConvBlockIllustration from '../components/interactive/ConvBlockIllustration';
import DeepCNNArchitectureViewer from '../components/interactive/DeepCNNArchitectureViewer';
import SpatialTransitionIllustration from '../components/interactive/SpatialTransitionIllustration';
import EuroSATStudyIllustration from '../components/interactive/EuroSATStudyIllustration';
import ModelSaveLoadIllustration from '../components/interactive/ModelSaveLoadIllustration';
import CNNQuizWidget from '../components/interactive/CNNQuizWidget';

export const slidesData = [
  // Slide 1: Title
  {
    id: 1,
    type: 'title',
    title: 'Arquiteturas Convolucionais Profundas para Imagens RGB',
    subtitle: 'Aula 07 — Classificação de Imagens de Satélite (EuroSAT) e Salvamento de Modelos',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas | Graduação Faculdade Infnet',
    notes: `Olá a todos e sejam muito bem-vindos à nossa sétima aula de Redes Neurais Profundas!

Na aula anterior, entendemos a matemática fundamental da convolução e do pooling em matrizes 2D simples do MNIST. Hoje, damos o salto para o mundo real da Visão Computacional: imagens coloridas com 3 canais de cor RGB, usando o dataset EuroSAT de imagens de satélite.

Aprenderemos de forma bem tranquila e passo a passo como o PyTorch organiza tensores 4D multicanais no padrão NCHW, como os filtros convolucionais operam em 3 dimensões, como criar pipelines de Data Augmentation com torchvision.transforms, como construir nossa EuroSATCNN e — muito importante — como salvar e recarregar o melhor modelo treinado com state_dict!

Esta aula é a referência direta e gabarito prático para quem escolher a Opção CNN no Projeto 2. Vamos começar!`
  },

  // Slide 2: Custom - TensorChannelsComparison
  {
    id: 2,
    type: 'custom',
    title: 'Da Escala de Cinza para o RGB Multicanal',
    subtitle: 'Ilustração comparativa entre um tensor monocanal e um tensor de três canais',
    component: <TensorChannelsComparison />,
    notes: `Enquanto no MNIST tínhamos apenas 1 canal de intensidade, imagens do mundo real trazem 3 camadas sobrepostas: Red, Green e Blue.
Na ilustração vemos à esquerda o tensor monocanal (1, H, W) com uma única matriz 2D, e à direita o tensor RGB (3, H, W) com três matrizes empilhadas. Atenção à convenção de dimensões: o PyTorch exige estritamente o formato NCHW (Lote, Canais, Altura, Largura), diferente do HWC usado pelo OpenCV e Matplotlib!`
  },

  // Slide 3: Custom - RGBChannelsVisualizer
  {
    id: 3,
    type: 'custom',
    title: 'Visualizador Interativo: Decomposição de Canais RGB',
    subtitle: 'Isole cada canal de cor e veja como diferentes comprimentos de onda revelam características distintas',
    component: <RGBChannelsVisualizer />,
    notes: `Vejam na tela como uma imagem RGB de 4x4 pixels se decompõe em três matrizes numéricas independentes: Canal 0 (Vermelho), Canal 1 (Verde) e Canal 2 (Azul).
Em imagens de satélite como o EuroSAT, florestas e pastagens se destacam no canal Verde (G), rios e lagos no canal Azul (B), e áreas urbanas ou solo exposto apresentam forte resposta nos canais R e G. A combinação dos 3 canais é a chave para classificar o uso do solo!`
  },

  // Slide 4: Custom - MultichannelConvIllustration
  {
    id: 4,
    type: 'custom',
    title: 'Convoluções Através de Múltiplos Canais',
    subtitle: 'Como um único filtro 3D combina os 3 canais e gera 1 mapa de características 2D',
    component: <MultichannelConvIllustration />,
    notes: `Uma dúvida comum entre alunos: se a entrada tem 3 canais, a saída de um filtro também terá 3? Não!
Como mostra a ilustração, cada filtro convolucional possui a mesma profundidade da entrada (3 fatias de 3x3: uma para R, uma para G e uma para B). Ele convoluciona cada canal isoladamente, soma os 3 resultados e adiciona um viés, produzindo 1 único mapa 2D!
Portanto, o número de canais de saída é exatamente o número de filtros que escolhermos criar no nn.Conv2d.`
  },

  // Slide 5: Custom - TransformsPipelineIllustration
  {
    id: 5,
    type: 'custom',
    title: 'Pipelines com torchvision.transforms',
    subtitle: 'A esteira de pré-processamento obrigatória para imagens reais',
    component: <TransformsPipelineIllustration />,
    notes: `Imagens reais chegam em formatos diferentes do que a rede espera.
O módulo torchvision.transforms organiza a linha de montagem visualizada na tela: padroniza tamanho e aplica aumento de dados no treino, converte em tensor float [0.0, 1.0] no formato CHW com ToTensor() e normaliza as ativações com Normalize().`
  },

  // Slide 6: Custom - DataAugmentationIllustration
  {
    id: 6,
    type: 'custom',
    title: 'Data Augmentation: Treino vs. Validação',
    subtitle: 'Ensinando invariâncias sem alterar o rótulo da imagem',
    component: <DataAugmentationIllustration />,
    notes: `Prestem muita atenção na ilustração: Data Augmentation é aplicado EXCLUSIVAMENTE no conjunto de treinamento!
Se girarmos ou espelharmos uma imagem de rio ou floresta, ela continua sendo rio ou floresta. Já na validação e no teste, não aplicamos transformações aleatórias para garantir que a avaliação seja 100% reproduzível e justa.`
  },

  // Slide 6: Custom - ImageNetNormIllustration
  {
    id: 6,
    type: 'custom',
    title: 'A Normalização Padrão ImageNet',
    subtitle: 'Alinhando os canais RGB com a distribuição de milhões de imagens reais',
    component: <ImageNetNormIllustration />,
    notes: `Estes números mágicos de média e desvio padrão foram calculados sobre milhões de imagens do ImageNet.
Ao aplicar transforms.Normalize com esses valores, garantimos que as ativações de entrada de cada canal de cor fiquem centradas em zero e com variância unitária, eliminando assimetrias de iluminação entre câmeras diferentes.`
  },

  // Slide 8: Custom - ConvBlockIllustration
  {
    id: 8,
    type: 'custom',
    title: 'A Anatomia da CNN Profunda Moderna',
    subtitle: 'Composição de blocos Conv2d, BatchNorm2d, ReLU, MaxPool2d e Cabeça Densa',
    component: <ConvBlockIllustration />,
    notes: `Observem o padrão arquitetural clássico no diagrama:
Repetimos blocos modulares com Conv2d, BatchNorm2d, ReLU e MaxPool2d. Ao final da extração de características, aplicamos Flatten() para transformar o volume 3D em vetor 1D, passamos por Dropout(0.4) para evitar memorização e fechamos com as camadas Linear até os 10 logits de saída.`
  },

  // Slide 9: Custom - Upsampling & Architectures
  {
    id: 9,
    type: 'custom',
    title: 'Visualizador de Arquiteturas Convolucionais',
    subtitle: 'Acompanhe a redução da resolução espacial e o aumento na profundidade de canais',
    component: <DeepCNNArchitectureViewer />,
    notes: `Neste diagrama interativo, visualizem como as representações mudam de forma geométrica:
A imagem começa espaçosa e rasa (3 canais RGB) e gradualmente se estreita até se tornar um vetor latente compacto e denso em semântica.`
  },

  // Slide 10: Custom - SpatialTransitionIllustration
  {
    id: 10,
    type: 'custom',
    title: 'Cálculo da Transição Espacial para nn.Linear',
    subtitle: 'Como saber a dimensão exata de entrada da camada densa sem errar',
    component: <SpatialTransitionIllustration />,
    notes: `Um dos erros mais comuns de iniciantes é errar o número de neurônios da primeira camada densa após o Flattening.
Para nunca errar, acompanhem a redução na figura: no EuroSAT, a imagem começa em 64x64 e passa por 3 MaxPool2d(2, 2), caindo para 32, depois 16, depois 8x8. Multiplicando pelos 128 canais da última convolução, temos 128 x 8 x 8 = 8.192 entradas exatas!`
  },

  // Slide 11: Custom - EuroSATStudyIllustration
  {
    id: 11,
    type: 'custom',
    title: 'Estudo de Caso: Dataset EuroSAT (Satélite)',
    subtitle: 'Classificação de uso e cobertura do solo com imagens Sentinel-2',
    component: <EuroSATStudyIllustration />,
    notes: `O EuroSAT é um dataset clássico e super didático de sensoriamento remoto baseado nas imagens do satélite Sentinel-2.
Ele reúne 27 mil recortes coloridos de 64 por 64 pixels em 10 categorias de uso do solo. Como ele já vem pronto dentro do torchvision.datasets, não precisamos de nenhuma configuração externa para baixar e treinar nossa CNN!`
  },

  // Slide 12: Custom - ModelSaveLoadIllustration
  {
    id: 12,
    type: 'custom',
    title: 'Salvando e Carregando o Modelo (state_dict)',
    subtitle: 'Persistindo os pesos aprendidos para nunca perder seu treinamento',
    component: <ModelSaveLoadIllustration />,
    notes: `Um ponto essencial desta aula é aprender a salvar o modelo do jeito certo no PyTorch!
Em vez de salvar o objeto Python inteiro, salvamos o state_dict — o dicionário com todos os pesos aprendidos. Durante o loop, sempre que a perda de validação atingir um novo recorde mínimo, salvamos um checkpoint. Depois, basta instanciar a arquitetura limpa, carregar o state_dict e colocar em modo eval() para fazer predições!`
  },

  // Slide 13: Custom - Quiz
  {
    id: 13,
    type: 'custom',
    title: 'Quiz de Fixação: CNNs em Imagens RGB Reais',
    subtitle: 'Teste seus conhecimentos sobre tensores NCHW, transforms e cálculo dimensional',
    component: <CNNQuizWidget />,
    notes: `Hora do nosso teste de fixação!
Respondam às perguntas interativas sobre a ordem das dimensões no PyTorch, o uso correto de Data Augmentation e o cálculo de transição para camadas lineares.`
  }
];
