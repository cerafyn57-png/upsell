import React from 'react';
import { 
  Code2, 
  Smartphone, 
  Monitor, 
  RotateCcw, 
  Sparkles, 
  ExternalLink, 
  Settings, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

interface ControlToolbarProps {
  viewMode: 'desktop' | 'mobile' | 'tablet';
  setViewMode: (mode: 'desktop' | 'mobile' | 'tablet') => void;
  onOpenCodeModal: () => void;
  onOpenSettingsModal: () => void;
  onSimulateExitIntent: () => void;
  onSimulateMobileBack: () => void;
  onResetSession: () => void;
  downsellShown: boolean;
}

export const ControlToolbar: React.FC<ControlToolbarProps> = ({
  viewMode,
  setViewMode,
  onOpenCodeModal,
  onOpenSettingsModal,
  onSimulateExitIntent,
  onSimulateMobileBack,
  onResetSession,
  downsellShown,
}) => {
  return (
    <nav className="bg-slate-900 text-slate-100 border-b border-slate-800 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-md sticky top-0 z-40">
      {/* Brand & Badge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <h1 className="text-sm font-extrabold tracking-tight text-white flex items-center gap-1.5">
            Kit Vendedora Rápida
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase">
              Order Bump + Downsell
            </span>
          </h1>
        </div>

        {/* Status da Sessão */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700">
          <span className={`w-2 h-2 rounded-full ${downsellShown ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
          <span className="text-slate-300">
            Downsell nesta sessão:{' '}
            <strong className={downsellShown ? 'text-amber-300 font-semibold' : 'text-emerald-300 font-semibold'}>
              {downsellShown ? 'Já Exibido (Bloqueado)' : 'Pronto para Disparo (1x)'}
            </strong>
          </span>
        </div>
      </div>

      {/* Simulator Device Switcher */}
      <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
        <button
          onClick={() => setViewMode('mobile')}
          className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            viewMode === 'mobile'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
          title="Modo Celular (Mobile 375px)"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Mobile (80%)</span>
        </button>

        <button
          onClick={() => setViewMode('desktop')}
          className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            viewMode === 'desktop'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
          title="Modo Desktop (Tela Cheia)"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Desktop</span>
        </button>
      </div>

      {/* Trigger & Testing Actions */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Simular Desktop Exit Intent */}
        <button
          onClick={onSimulateExitIntent}
          className="px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-bold flex items-center gap-1.5 transition"
          title="Simula o mouse saindo pela parte superior da tela (clientY <= 0)"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Testar Exit-Intent</span>
        </button>

        {/* Simular Botão Voltar Mobile */}
        <button
          onClick={onSimulateMobileBack}
          className="px-2.5 py-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-bold flex items-center gap-1.5 transition"
          title="Simula o evento popstate do botão voltar do celular"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Testar Voltar Celular</span>
        </button>

        {/* Resetar Sessão */}
        <button
          onClick={onResetSession}
          className="px-2 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1 border border-slate-700 transition"
          title="Reseta o sessionStorage para permitir ver o downsell de novo"
        >
          <RotateCcw className="w-3 h-3 text-slate-400" />
          <span className="hidden xl:inline">Resetar Sessão</span>
        </button>

        {/* Configurações de Links */}
        <button
          onClick={onOpenSettingsModal}
          className="p-1.5 sm:px-2.5 sm:py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
          title="Editar Links do Checkout"
        >
          <Settings className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">Links</span>
        </button>

        {/* Visualizar Código Completo */}
        <button
          onClick={onOpenCodeModal}
          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
          title="Copiar código HTML puro para hospedagem"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Ver / Copiar HTML</span>
        </button>
      </div>
    </nav>
  );
};
