import React from 'react';

export default function ModelSaveLoadIllustration() {
  return (
    <div className="interactive-container">
      <div className="interactive-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge-tag badge-cyan">Persistência em PyTorch</span>
          <h3 style={{ margin: 0, color: '#0A345D', fontSize: '1.15rem' }}>
            Ciclo Completo: Salvar o Melhor Checkpoint e Carregar para Inferência
          </h3>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '10px 14px' }}>
        <svg viewBox="0 0 880 310" style={{ width: '100%', height: 'auto', maxHeight: '325px', display: 'block' }}>
          <defs>
            <marker id="arrowSave" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A345D" />
            </marker>
          </defs>

          {/* Left: Save Phase */}
          <rect x="20" y="14" width="350" height="282" rx="12" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />
          <rect x="36" y="26" width="215" height="24" rx="12" fill="#DCFCE7" />
          <text x="143" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
            1. SALVAR NO TREINO (CHECKPOINT)
          </text>

          <rect x="44" y="68" width="302" height="62" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="195" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
            A cada época, checar validação:
          </text>
          <text x="195" y="114" textAnchor="middle" fontSize="12" fontFamily="Fira Code, monospace" fill="#15803D" fontWeight="700">
            if val_loss &lt; best_val_loss:
          </text>

          <line x1="195" y1="132" x2="195" y2="162" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowSave)" />

          <rect x="44" y="168" width="302" height="74" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2" />
          <text x="195" y="194" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0A345D">
            Salva apenas os pesos (state_dict):
          </text>
          <text x="195" y="218" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fill="#0F172A" fontWeight="700">
            torch.save(model.state_dict(), path)
          </text>

          <text x="195" y="274" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
            Leve, portátil e imune a quebra de código
          </text>

          {/* Center: File on Disk */}
          <line x1="372" y1="155" x2="404" y2="155" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowSave)" />

          <g transform="translate(410, 96)">
            <rect width="110" height="118" rx="12" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.5" />
            <text x="55" y="42" textAnchor="middle" fontSize="28">💾</text>
            <text x="55" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D" fontFamily="Fira Code, monospace">
              eurosat_cnn
            </text>
            <text x="55" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0A345D" fontFamily="Fira Code, monospace">
              _best.pt
            </text>
            <text x="55" y="106" textAnchor="middle" fontSize="10" fill="#0369A1" fontWeight="700">
              Pesos em disco
            </text>
          </g>

          <line x1="522" y1="155" x2="554" y2="155" stroke="#0A345D" strokeWidth="2.5" markerEnd="url(#arrowSave)" />

          {/* Right: Load Phase */}
          <rect x="560" y="14" width="300" height="282" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="576" y="26" width="225" height="24" rx="12" fill="#E0F2FE" />
          <text x="688" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
            2. CARREGAR PARA INFERÊNCIA
          </text>

          <rect x="582" y="68" width="256" height="52" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="710" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0A345D">
            1) Instanciar arquitetura limpa:
          </text>
          <text x="710" y="109" textAnchor="middle" fontSize="11" fontFamily="Fira Code, monospace" fill="#0369A1">
            m = EuroSATCNN(10).to(device)
          </text>

          <line x1="710" y1="122" x2="710" y2="144" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowSave)" />

          <rect x="582" y="150" width="256" height="54" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2" />
          <text x="710" y="172" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0A345D">
            2) Carregar pesos salvos:
          </text>
          <text x="710" y="191" textAnchor="middle" fontSize="10.5" fontFamily="Fira Code, monospace" fill="#0F172A" fontWeight="700">
            m.load_state_dict(torch.load(...))
          </text>

          <line x1="710" y1="206" x2="710" y2="228" stroke="#0A345D" strokeWidth="2" markerEnd="url(#arrowSave)" />

          <rect x="582" y="234" width="256" height="44" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
          <text x="710" y="261" textAnchor="middle" fontSize="11.5" fontFamily="Fira Code, monospace" fill="#15803D" fontWeight="800">
            m.eval() → Previsão no Teste!
          </text>
        </svg>
      </div>
    </div>
  );
}
