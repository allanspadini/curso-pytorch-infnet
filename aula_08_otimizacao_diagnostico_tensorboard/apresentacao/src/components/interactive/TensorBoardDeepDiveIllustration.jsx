import React from 'react';

export default function TensorBoardDeepDiveIllustration() {
  return (
    <div className="visual-step-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Protagonista da Aula 08</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.1rem' }}>
            Anatomia do TensorBoard (<code style={{ fontFamily: 'var(--font-mono)' }}>SummaryWriter</code>): 5 Abas para Auditar Redes
          </h3>
        </div>
        <span className="badge-tag badge-green">1 Subpasta = 1 Experimento Comparável</span>
      </div>

      <svg viewBox="0 0 960 390" style={{ width: '100%', height: 'auto', maxHeight: '425px', display: 'block', margin: '4px auto' }}>
        <defs>
          <marker id="arrTBDeep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
          </marker>
        </defs>

        {/* Left Panel: Organized runs directory */}
        <rect x="16" y="14" width="280" height="364" rx="12" fill="#F8FAFC" stroke="#0A345D" strokeWidth="2" />
        <rect x="16" y="14" width="280" height="38" rx="12" fill="#E0F2FE" />
        <text x="156" y="38" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369A1">
          runs/aula08_utkface/
        </text>

        <text x="32" y="72" fontSize="10.2" fontWeight="700" fill="#334155">
          Cada treino grava sua subpasta:
        </text>

        {[
          { name: '00_inspecao_modelo', desc: 'Grade de rostos + Grafo', bg: '#F3E8FF', border: '#9333EA', text: '#6B21A8' },
          { name: 'exp1_sgd / momentum / adamw', desc: 'Duelo de otimizadores', bg: '#EFF6FF', border: '#0284C7', text: '#0369A1' },
          { name: 'exp2_lr_alta_sem / com_clip', desc: 'Efeito do Clipping', bg: '#FFF7ED', border: '#F97316', text: '#C2410C' },
          { name: 'exp3_age_cnn_principal', desc: 'Treino completo + HParams', bg: '#DCFCE7', border: '#16A34A', text: '#15803D' },
          { name: 'exp4_optuna_melhor', desc: 'Parâmetros vencedores', bg: '#E0F2FE', border: '#0284C7', text: '#0369A1' },
        ].map((item, idx) => (
          <g key={item.name} transform={`translate(30, ${86 + idx * 55})`}>
            <rect width="252" height="44" rx="7" fill={item.bg} stroke={item.border} strokeWidth="1.5" />
            <text x="10" y="19" fontSize="9.8" fontFamily="Fira Code, monospace" fontWeight="800" fill={item.text}>
              {item.name}
            </text>
            <text x="10" y="35" fontSize="9.5" fontWeight="600" fill="#334155">
              {item.desc}
            </text>
          </g>
        ))}

        {/* Arrow from runs folder to TensorBoard 5 Tabs */}
        <line x1="300" y1="196" x2="334" y2="196" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrTBDeep)" />

        {/* Right Panel: 5 Practical TensorBoard Tabs */}
        <rect x="340" y="14" width="604" height="364" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        <rect x="340" y="14" width="604" height="38" rx="12" fill="#EFF6FF" />
        <text x="642" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
          Os 5 Painéis do SummaryWriter na Aula 08
        </text>

        {/* Tab 1: IMAGES */}
        <rect x="358" y="66" width="276" height="92" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="370" y="76" width="76" height="20" rx="10" fill="#E0F2FE" />
        <text x="408" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">1. IMAGES</text>
        <text x="454" y="90" fontSize="10" fontWeight="800" fill="#0A345D">Auditoria Visual</text>
        <text x="370" y="114" fontSize="9.4" fontFamily="Fira Code, monospace" fill="#0369A1">
          writer.add_image("UTKFace/Lote", grid)
        </text>
        <text x="370" y="132" fontSize="9.4" fontFamily="Fira Code, monospace" fill="#0369A1">
          writer.add_figure("Real_vs_Pred", fig)
        </text>
        <text x="370" y="149" fontSize="9.2" fill="#475569">Confirma dados desnormalizados e dispersão.</text>

        {/* Tab 2: GRAPHS */}
        <rect x="650" y="66" width="276" height="92" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="662" y="76" width="76" height="20" rx="10" fill="#F3E8FF" />
        <text x="700" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6B21A8">2. GRAPHS</text>
        <text x="746" y="90" fontSize="10" fontWeight="800" fill="#0A345D">Topologia da Rede</text>
        <text x="662" y="114" fontSize="9.4" fontFamily="Fira Code, monospace" fill="#6B21A8">
          modelo.eval()
        </text>
        <text x="662" y="132" fontSize="9.4" fontFamily="Fira Code, monospace" fill="#6B21A8">
          writer.add_graph(modelo, xb)
        </text>
        <text x="662" y="149" fontSize="9.2" fill="#475569">Inspeciona blocos Conv2d, Pool e Linear.</text>

        {/* Tab 3: SCALARS */}
        <rect x="358" y="170" width="276" height="96" rx="8" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.8" />
        <rect x="370" y="180" width="82" height="20" rx="10" fill="#DCFCE7" />
        <text x="411" y="194" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">3. SCALARS</text>
        <text x="460" y="194" fontSize="10" fontWeight="800" fill="#0A345D">Curvas em Paralelo</text>
        <text x="370" y="218" fontSize="9.3" fontFamily="Fira Code, monospace" fill="#15803D">
          add_scalar("Metricas/Val_MAE_Anos", v, ep)
        </text>
        <text x="370" y="236" fontSize="9.3" fontFamily="Fira Code, monospace" fill="#15803D">
          add_scalar("Diagnostico/GradNorm", g, ep)
        </text>
        <text x="370" y="254" fontSize="9.2" fill="#334155">Compara SGD, Momentum e AdamW no mesmo plot!</text>

        {/* Tab 4: HISTOGRAMS */}
        <rect x="650" y="170" width="276" height="96" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.8" />
        <rect x="662" y="180" width="96" height="20" rx="10" fill="#FFEDD5" />
        <text x="710" y="194" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C2410C">4. HISTOGRAMS</text>
        <text x="766" y="194" fontSize="10" fontWeight="800" fill="#0A345D">Pesos &amp; Grads</text>
        <text x="662" y="218" fontSize="9.3" fontFamily="Fira Code, monospace" fill="#C2410C">
          add_histogram("Pesos/conv1", w, ep)
        </text>
        <text x="662" y="236" fontSize="9.3" fontFamily="Fira Code, monospace" fill="#C2410C">
          add_histogram("Gradientes/conv1", g, ep)
        </text>
        <text x="662" y="254" fontSize="9.2" fill="#334155">Detecta pesos mortos ou gradientes explosivos.</text>

        {/* Tab 5: HPARAMS */}
        <rect x="358" y="278" width="568" height="86" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
        <rect x="372" y="289" width="84" height="20" rx="10" fill="#BAE6FD" />
        <text x="414" y="303" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">5. HPARAMS</text>
        <text x="466" y="303" fontSize="10.5" fontWeight="800" fill="#0A345D">Tabela de Hiperparâmetros × Métricas Finais</text>
        <text x="372" y="328" fontSize="8.8" fontFamily="Fira Code, monospace" fontWeight="700" fill="#0A345D">
          writer.add_hparams(&#123;"lr": 1.5e-3, "dropout": 0.25&#125;, &#123;"hparam/mae": mae&#125;, run_name=".")
        </text>
        <text x="372" y="349" fontSize="9.1" fill="#334155">
          Cruza LR, Weight Decay, Dropout e Canais com o menor MAE obtido (inclusive do Optuna).
        </text>
      </svg>

      <div className="visual-caption">
        Com <code style={{ fontFamily: 'var(--font-mono)' }}>%tensorboard --logdir runs/aula08_utkface</code>, todos os experimentos aparecem organizados para comparação imediata.
      </div>
    </div>
  );
}
