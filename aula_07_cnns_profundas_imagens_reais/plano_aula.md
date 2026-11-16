# Plano de Aula - Aula 07: Arquiteturas Convolucionais Profundas para Imagens RGB (EuroSAT)

**Tema**: Visão computacional com imagens coloridas (RGB), convoluções multicanal (3D), pré-processamento e aumento de dados com `torchvision.transforms`, cálculo geométrico de transição para camadas densas, construção da arquitetura `EuroSATCNN` com `BatchNorm2d`, salvamento e recarga de modelos via `state_dict` e classificação multiclasse no dataset EuroSAT.  
**Duração da Aula Síncrona**: 1h30 (90 minutos)  
**Modalidade**: Graduação EAD (Faculdade Infnet)  
**Conexão com a Avaliação**: É a referência direta e gabarito prático para a **Opção CNN do Projeto 2: Arquitetura Especializada**.

---

## 🎯 Objetivos de Aprendizagem
Ao final desta aula, o aluno será capaz de:
1. **Compreender a Estrutura de Tensores RGB**: Manipular tensores 4D no formato PyTorch $(N, C=3, H, W)$, entendendo a separação e combinação dos canais Vermelho, Verde e Azul.
2. **Explicar Convoluções Através dos Canais**: Demonstrar matematicamente como um filtro convolucional opera em profundidade 3D (largura $\times$ altura $\times$ canais de entrada) somando as contribuições para produzir um único mapa 2D.
3. **Construir Pipelines de Data Augmentation**: Utilizar `torchvision.transforms` para aplicar transformações estocásticas no treino (`RandomHorizontalFlip`, `RandomVerticalFlip`, `RandomRotation`) e normalização com estatísticas do ImageNet (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`), mantendo validação e teste determinísticos.
4. **Calcular a Transição Espacial para Camadas Lineares**: Determinar analiticamente o número exato de neurônios de entrada para `nn.Linear` após múltiplas camadas de convolução e pooling ($128 \times 8 \times 8 = 8.192$).
5. **Implementar a Arquitetura `EuroSATCNN`**: Estruturar blocos modulares (`nn.Conv2d` -> `nn.BatchNorm2d` -> `nn.ReLU` -> `nn.MaxPool2d`) e camada de regularização `nn.Dropout`.
6. **Salvar e Carregar Modelos com `state_dict`**: Persistir automaticamente o melhor checkpoint de validação (`torch.save`) e recarregar os pesos (`load_state_dict`) para avaliação cega no teste e inferência.

---

## 🧭 Roteiro da Aula Síncrona (90 Minutos)

```
[00-20 min: Da Escala de Cinza ao RGB Multicanal] ──> [20-40 min: Data Augmentation & Transforms]
                                                                        │
                                                                        ▼
[70-90 min: Salvamento (state_dict), Teste & Projeto 2] <── [40-70 min: Arquitetura EuroSATCNN]
```

### Detalhamento dos Blocos:
1. **Bloco 1 (00–20 min) — Imagens Coloridas & Tensores NCHW**:
   - Da matriz 2D para o volume 3D: os 3 canais de cor RGB.
   - O formato padrão do PyTorch: `(Batch, Channels, Height, Width)` vs formatos de bibliotecas como OpenCV/Matplotlib `(H, W, C)`.
   - Demonstração no `RGBChannelsVisualizer` e visualização dos canais R, G, B no EuroSAT.

2. **Bloco 2 (20–40 min) — Pré-Processamento & Data Augmentation**:
   - Por que imagens de satélite aceitam espelhamentos e rotações sem mudar o rótulo.
   - O pipeline `torchvision.transforms`: transformações aleatórias apenas no treino vs transformações determinísticas na validação/teste.
   - Normalização com médias e desvios padrão globais do ImageNet.

3. **Bloco 3 (40–70 min) — Construção da CNN Profunda no PyTorch**:
   - Blocos convolucionais modernos: `Conv2d` seguido de `BatchNorm2d`, `ReLU` e `MaxPool2d`.
   - Transição geométrica da última saída de pooling (`8x8`) para a camada `nn.Linear(8192, 256)`.
   - Demonstração no `DeepCNNArchitectureViewer`.

4. **Bloco 4 (70–90 min) — Salvamento (`state_dict`), Avaliação & Conexão com o Projeto 2**:
   - Treinamento no dataset `EuroSAT` (`torchvision.datasets.EuroSAT`).
   - Checkpointing: salvando `eurosat_cnn_best.pt` sempre que `val_loss` melhorar.
   - Recarga do modelo salvo para avaliação no conjunto de teste e leitura da Matriz de Confusão multiclasse.
   - Checklist de entrega da Opção CNN no Projeto 2 e transição para a Aula 08 (Otimização Avançada, Diagnóstico e TensorBoard).

---

## 🛠️ Recursos Didáticos & Tecnologias
- **Apresentação Interativa em React + Vite (`apresentacao/`):** 13 slides visuais com decomposição de canais RGB, diagramas arquiteturais e guia de salvamento de modelos.
- **Simuladores Interativos:**
  1. *RGBChannelsVisualizer*: Separação interativa dos canais R, G e B e visualização dos planos de cor.
  2. *DeepCNNArchitectureViewer*: Visualização do fluxo de representações espaciais profundas (`64x64` até `8x8`).
  3. *CNNQuizWidget*: Quiz de fixação sobre tensores 4D, transforms e camadas convolucionais.
- **Dataset do Mundo Real:** `EuroSAT` (27.000 imagens de satélite Sentinel-2, 10 classes de uso do solo via `torchvision.datasets.EuroSAT`).
- **Jupyter Notebook Prático:** `aula_07_cnns_profundas_imagens_reais.ipynb` (Base direta do Projeto 2).
