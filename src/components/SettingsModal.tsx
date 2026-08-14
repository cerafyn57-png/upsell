import React, { useState } from 'react';
import { X, Link2, Check, RotateCcw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutLink47: string;
  setCheckoutLink47: (url: string) => void;
  checkoutLink27: string;
  setCheckoutLink27: (url: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  checkoutLink47,
  setCheckoutLink47,
  checkoutLink27,
  setCheckoutLink27,
}) => {
  const [link47Input, setLink47Input] = useState(checkoutLink47);
  const [link27Input, setLink27Input] = useState(checkoutLink27);
  const [savedMessage, setSavedMessage] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLink47(link47Input.trim() || 'https://pay.kiwify.com.br/0Ra5y7F');
    setCheckoutLink27(link27Input.trim() || 'https://pay.kiwify.com.br/vHNTXul');
    setSavedMessage(true);
    setTimeout(() => {
      setSavedMessage(false);
      onClose();
    }, 900);
  };

  const handleResetDefaults = () => {
    setLink47Input('https://pay.kiwify.com.br/0Ra5y7F');
    setLink27Input('https://pay.kiwify.com.br/vHNTXul');
    setCheckoutLink47('https://pay.kiwify.com.br/0Ra5y7F');
    setCheckoutLink27('https://pay.kiwify.com.br/vHNTXul');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 rounded-xl">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Links de Checkout (Kiwify / Hotmart / Eduzz)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personalize os links dos botões da oferta e do downsell
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              1. Link do Checkout Principal (R$ 47,90)
            </label>
            <div className="relative">
              <input
                type="text"
                value={link47Input}
                onChange={(e) => setLink47Input(e.target.value)}
                placeholder="Ex: https://pay.kiwify.com.br/xxxxx"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Placeholder original: <code className="text-emerald-600 dark:text-emerald-400 font-mono">[PLACEHOLDER_LINK_CHECKOUT_47]</code>
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              2. Link do Checkout Downsell (R$ 27,90)
            </label>
            <div className="relative">
              <input
                type="text"
                value={link27Input}
                onChange={(e) => setLink27Input(e.target.value)}
                placeholder="Ex: https://pay.kiwify.com.br/yyyyy"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Placeholder original: <code className="text-emerald-600 dark:text-emerald-400 font-mono">[PLACEHOLDER_LINK_CHECKOUT_27]</code>
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restaurar Placeholders
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition"
              >
                {savedMessage ? <Check className="w-4 h-4" /> : null}
                {savedMessage ? 'Salvo!' : 'Aplicar Alterações'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
