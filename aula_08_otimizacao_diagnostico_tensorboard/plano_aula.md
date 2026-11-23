# Plano de Aula - Aula 08: Otimização Avançada, Diagnóstico de Gradientes e TensorBoard (Regressão em Imagens)

**Tema**: Regressão contínua em imagens aplicada ao dataset real do Kaggle **UTKFace** (*Estimativa de Idade Facial* com pré-processamento simples igual ao da Aula 07), monitoramento protagonista com **TensorBoard** (`SummaryWriter`: `IMAGES`, `GRAPHS`, `SCALARS`, `HISTOGRAMS`, `HPARAMS`), motores de otimização (**SGD**, **Momentum**, **AdamW**), agendamento de taxa de aprendizado (`StepLR`, `ReduceLROnPlateau`), diagnóstico de normas de gradientes ($\|\nabla_\theta L\|_2$), **Gradient Clipping**, persistência via `state_dict` e busca bayesiana com **Optuna**.  
**Duração da Aula Síncrona**: 1h30 (90 minutos)  
**Modalidade**: Graduação EAD (Faculdade Infnet)  
**Conexão com a Avaliação**: Fecha todos os requisitos de otimização, diagnóstico, checkpointing e TensorBoard do **Projeto 1** e serve como ponte prática para problemas de **regressão visual no Projeto 2 (Opção CNN)**, estendendo a classificação RGB da Aula 07 (EuroSAT).

---

## 🎯 Objetivos de Aprendizagem
Ao final desta aula, o aluno será capaz de:
1. **Modelar Regressão Contínua em Imagens (`AgeCNN`)**: Reaproveitar o pipeline `torchvision.transforms` da Aula 07 em fotos do Kaggle (**UTKFace**) e adaptar a cabeça da CNN (`nn.Linear(..., 1)` sem ativação final) com `nn.MSELoss()`, avaliando em **MAE (anos)**, **RMSE (anos)** e **$R^2$**.
2. **Instrumentar e Auditar Experimentos no TensorBoard (`SummaryWriter`)**: Organizar múltiplos treinos em subpastas de `runs/aula08_utkface/`, registrar mosaicos de imagens (`add_image`), o grafo da rede (`add_graph`), escalares comparativos (`add_scalar`), histogramas de pesos/gradientes (`add_histogram`), figuras de dispersão (`add_figure`) e hiperparâmetros (`add_hparams`).
3. **Diferenciar Algoritmos de Otimização**: Explicar por que Momentum e taxas adaptativas superam vales estreitos na superfície de perda e dominar as vantagens do **AdamW** com desacoplamento do *Weight Decay*.
4. **Configurar Agendadores de Taxa de Aprendizado (LR Schedulers)**: Comparar decaimento programado (`StepLR` / `Cosine`) vs. reativo (`ReduceLROnPlateau`) para refinar a convergência sem oscilar no fundo do vale.
5. **Calcular e Diagnosticar Gradient Norms + Clipping**: Medir $\|\nabla_\theta L\|_2$ por época e conter picos com `torch.nn.utils.clip_grad_norm_` mantendo 100% da direção do gradiente.
6. **Gerenciar Checkpoints (`state_dict`) e Busca com Optuna**: Salvar os pesos do menor erro de validação, restaurá-los com `weights_only=True` e estruturar estudos com amostrador TPE e `MedianPruner`.

---

## 🧭 Roteiro da Aula Síncrona (90 Minutos)

```text
[00-15 min: Regressão Visual (UTKFace/Kaggle) & Transforms] ──> [15-35 min: TensorBoard na Prática (5 Abas)]
                                                                                │
[75-90 min: Optuna, HParams & Análise de Erros] <── [55-75 min: GradNorm, Clipping & state_dict] <── [35-55 min: AdamW & Schedulers]
```

### Detalhamento dos Blocos:
1. **Bloco 1 (00–15 min) — Caso Prático Kaggle (`UTKFace`) & Cabeça de Regressão (`AgeCNN`)**:
   - Ingestão descomplicada com `kagglehub.dataset_download("jangedoo/utkface-new")`, extração da idade diretamente do nome do arquivo (`split("_")[0]`) e reutilização do `torchvision.transforms` da Aula 07 (`AgeRegressionStudyIllustration`, `CNNRegressionHeadIllustration`).
2. **Bloco 2 (15–35 min) — TensorBoard como Protagonista (`SummaryWriter`)**:
   - Organização de `runs/aula08_utkface/` em subpastas por experimento (`TensorBoardDeepDiveIllustration`).
   - Registro inicial de grade de rostos (`make_grid` + `add_image`) e arquitetura (`add_graph`), além do padrão modular de registro por época (`SCALARS`, `HISTOGRAMS`, `add_figure`).
3. **Bloco 3 (35–55 min) — Do SGD ao AdamW & LR Schedulers**:
   - Comparação de trajetórias na ravina (`OptimizerLandscapeIllustration`) e comparação ao vivo no TensorBoard entre `exp1_sgd`, `exp1_sgd_momentum` e `exp1_adamw`.
   - `StepLR` vs `ReduceLROnPlateau` (`LROptimizerSimulator` e `SchedulerComparisonIllustration`).
4. **Bloco 4 (55–75 min) — Diagnóstico de Gradientes, Clipping & Checkpoints (`state_dict`)**:
   - Termômetro de $\|\nabla_\theta L\|_2$ (`GradientNormFormulaIllustration`), fluxo por camada (`GradientFlowSimulator`), contenção radial com `clip_grad_norm_` (`GradientClippingIllustration` e `TrainingDiagnosticsWidget`).
   - Comparação de múltiplas runs no TensorBoard e persistência segura em `age_cnn_best.pt` (`TensorBoardCheckpointIllustration`).
5. **Bloco 5 (75–90 min) — Optuna (`TPE` + `MedianPruner`), `add_hparams` & Análise de Erros**:
   - Busca bayesiana com Optuna (`OptunaSearchIllustration`) e registro do melhor trial na aba `HPARAMS`.
   - Avaliação cega no teste contra o Baseline Ingênuo, dispersão Real vs. Predito e inspeção dos 4 melhores/4 piores erros em anos.
   - Quiz de fixação (`QuizWidget`).

---

## 🛠️ Recursos Didáticos & Apresentação (14 Slides Visuais em Tema Claro)
- **Slides Interativos e Ilustrações (`apresentacao/`, 14 slides em tema 100% claro)**:
  1. **Slide 1**: Capa — *Otimização Avançada, Diagnóstico de Gradientes e TensorBoard*
  2. **Slide 2**: *Caso Prático (Kaggle): Estimativa de Idade Facial (UTKFace)* (`AgeRegressionStudyIllustration`)
  3. **Slide 3**: *Da Classificação (Aula 07) à Regressão Visual (`AgeCNN`)* (`CNNRegressionHeadIllustration`)
  4. **Slide 4**: *A Física dos Otimizadores: SGD, Momentum e AdamW* (`OptimizerLandscapeIllustration`)
  5. **Slide 5**: *Simulador Interativo: Agendadores de Taxa de Aprendizado* (`LROptimizerSimulator`)
  6. **Slide 6**: *StepLR vs. ReduceLROnPlateau* (`SchedulerComparisonIllustration`)
  7. **Slide 7**: *Termômetro da Norma dos Gradientes ($\|\nabla_\theta L\|_2$)* (`GradientNormFormulaIllustration`)
  8. **Slide 8**: *Simulador Interativo: Fluxo de Gradientes por Camada* (`GradientFlowSimulator`)
  9. **Slide 9**: *Gradient Clipping: Contendo Explosões sem Mudar a Direção* (`GradientClippingIllustration`)
  10. **Slide 10**: *Painel Interativo de Diagnóstico de Treinamento* (`TrainingDiagnosticsWidget`)
  11. **Slide 11**: *TensorBoard na Prática: Anatomia do `SummaryWriter`* (`TensorBoardDeepDiveIllustration`)
  12. **Slide 12**: *Comparação de Runs no TensorBoard & Checkpoint via `state_dict`* (`TensorBoardCheckpointIllustration`)
  13. **Slide 13**: *Busca Bayesiana de Hiperparâmetros com Optuna (TPE + Pruning)* (`OptunaSearchIllustration`)
  14. **Slide 14**: *Quiz de Fixação: Regressão Visual, Otimização & TensorBoard* (`QuizWidget`)
- **Jupyter Notebook Prático (Células Curtas e Modulares)**: [`aula_08_otimizacao_diagnostico_tensorboard.ipynb`](aula_08_otimizacao_diagnostico_tensorboard.ipynb)
- **Roteiro de Narração**: [`falas_apresentador.md`](falas_apresentador.md)
