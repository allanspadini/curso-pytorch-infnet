# Plano de Aula — Aula 11: Modelagem de Dados Sequenciais, Séries Temporais e Redes Recorrentes (RNNs)

**Tema**: A quebra da hipótese I.I.D. em dados temporais, autocorrelação e prevenção de vazamento temporal, gargalos estruturais de MLPs em sequências, o algoritmo de Janelamento Deslizante (*Sliding Window*), tensores 3D `(batch, seq_len, features)` com `batch_first=True`, anatomia da Vanilla RNN (`nn.RNN`), estado oculto ($h_t$), compartilhamento de pesos no tempo, desenrolamento (*Unrolling*), Backpropagation Through Time (BPTT) e o dilema matemático de *Vanishing* vs. *Exploding Gradients*.  
**Duração da Aula Síncrona**: 1h30 (90 minutos)  
**Modalidade**: Graduação EAD (Faculdade Infnet)  
**Conexão com a Avaliação**: Estabelece os fundamentos teóricos, matemáticos e de engenharia de tensores 3D para a **Opção LSTM/GRU do Projeto 2** e prepara a base diagnóstica para o **Estudo de Caso 3** (Aula 12).

---

## 🎯 Objetivos de Aprendizagem
Ao final desta aula, o aluno será capaz de:
1. **Compreender a Quebra da Hipótese I.I.D.**: Identificar por que séries temporais violam a suposição de independência estatística (autocorrelação, tendência e sazonalidade) e aplicar partição estritamente cronológica sem vazamento de dados (`MinMaxScaler.fit()` isolado no treino).
2. **Criticar os Gargalos da MLP para Sequências**: Demonstrar visualmente a rigidez de janelas estáticas, a explosão de pesos por achatamento e a ausência de invariância temporal.
3. **Dominar o Algoritmo de Janelamento Deslizante (*Sliding Window*)**: Converter séries temporais brutas de comprimento $N$ em $N - w$ pares supervisionados $(X_t, y_t)$ preservando a seta do tempo.
4. **Manipular Tensores 3D no PyTorch**: Construir lotes tridimensionais `(batch_size, seq_len, features)` sob `batch_first=True` e diferenciar os retornos `output` `(B, L, H)` e `h_n` `(num_layers, B, H)`.
5. **Explicar a Mecânica da Vanilla RNN (`nn.RNN`)**: Interpretar a atualização recorrente $h_t = \tanh(W_{ih} x_t + b_{ih} + W_{hh} h_{t-1} + b_{hh})$ e a economia de parâmetros proporcionada pelo compartilhamento universal de pesos no tempo.
6. **Diagnosticar o Algoritmo BPTT e a Instabilidade de Gradientes**: Demonstrar como o produtório $\prod W_{hh}^\top \mathrm{diag}(1 - h_j^2)$ provoca desaparecimento exponencial (*Vanishing*) ou explosão (*Exploding*, mitigada via `clip_grad_norm_`).
7. **Treinar e Avaliar Previsores no Dataset AirPassengers**: Implementar o pipeline em PyTorch e avaliar previsões desnormalizadas com $MAE$, $RMSE$ e $WAPE$.

---

## 🧭 Roteiro da Aula Síncrona (90 Minutos)

```
[00-20 min: Quebra do I.I.D. & Sliding Window] ──> [20-45 min: Tensores 3D & Anatomia da nn.RNN]
                                                                            │
                                                                            ▼
[75-90 min: Prática AirPassengers & Projeto 2] <── [45-75 min: Unrolling, BPTT & Colapso de Memória]
```

### Detalhamento dos Blocos:
1. **Bloco 1 (00–20 min) — Seta Causal do Tempo & Janelamento Deslizante (Slides 1 a 5)**:
   - I.I.D. vs. Autocorrelação: por que `shuffle=True` no split falsifica métricas temporais (`IIDBreakdownIllustration`).
   - Limites de regressões lineares e MLPs em janelas temporais (`MLPTemporalBottleneckIllustration`).
   - Fórmula e matriz do algoritmo *Sliding Window* (`SlidingWindowFormulaIllustration`).
   - Simulação interativa de *Lookback* ($w$) e sazonalidade no `DemandForecastingSimulator` (`MAE`, `RMSE`, `WAPE`).

2. **Bloco 2 (20–45 min) — Tensores 3D & A Rede Recorrente Básica (Slides 6 a 9)**:
   - Geometria `(Batch, Seq_Len, Features)` com `batch_first=True` e extração `output[:, -1, :]` (`Tensor3DPyTorchIllustration`).
   - Anatomia matemática de `nn.RNN` com ativação $\tanh$ (`VanillaRNNFormulaIllustration`).
   - Execução aritmética passo a passo da memória $h_t$ (`RNNStepByStepSimulator`).
   - Analogia CNN $\leftrightarrow$ RNN e economia constante de parâmetros (`TemporalWeightSharingIllustration`).

3. **Bloco 3 (45–75 min) — Unrolling, BPTT & Limites de Memória (Slides 10 a 14)**:
   - Desenrolamento horizontal (*Unrolling*) e topologias *Many-to-One* vs. *Many-to-Many* (`RNNUnrolledStepDiagram`).
   - Regra da cadeia no tempo (BPTT) e multiplicação de Jacobianas (`BPTTFormulaIllustration`).
   - Experimentação ao vivo de *Vanishing* / *Exploding Gradients* e `clip_grad_norm_` (`RNNVanishingGradientSimulator` + `MemoryCollapseRegimesIllustration`).
   - Consolidação em 4 questões no `SequentialQuizWidget`.

4. **Bloco 4 (75–90 min) — Laboratório Prático no Jupyter Notebook**:
   - Execução guiada do pipeline sobre o dataset **AirPassengers** (144 meses, 1949–1960).
   - Comparação empírica de Regressão Linear vs. Redes Recorrentes com métricas de negócio ($MAE$, $RMSE$, $WAPE$) e ponte para LSTM/GRU na Aula 12.

---

## 🛠️ Recursos Didáticos & Tecnologias
- **Apresentação Interativa em React + Vite (`apresentacao/`):** 14 slides 100% visuais em tema claro (compatíveis com exportação fiel para PDF), combinando diagramas SVG dedicados, renderização matemática KaTeX e 5 simuladores/widgets interativos.
- **Dataset de Referência:** `AirPassengers` (demanda mensal de passageiros aéreos internacionais).
