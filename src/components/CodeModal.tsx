import React, { useState } from 'react';
import { Copy, Check, Download, ExternalLink, X, Code2 } from 'lucide-react';
import { generateSingleFileHtml } from '../data/htmlTemplate';

interface CodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutLink47: string;
  checkoutLink27: string;
}

export const CodeModal: React.FC<CodeModalProps> = ({
  isOpen,
  onClose,
  checkoutLink47,
  checkoutLink27,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlCode = generateSingleFileHtml(checkoutLink47, checkoutLink27);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Falha ao copiar:', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'upsell-kit-vendedora-rapida.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Código HTML Único (Pronto para Hospedar)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                HTML5 + CSS + Vanilla JS sem dependências externas (apenas Google Fonts)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiado!' : 'Copiar Código'}
            </button>

            <button
              onClick={handleDownload}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Baixar .html</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Informações dos Placeholders */}
        <div className="px-6 py-3 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-300 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold">Placeholders Configurados:</span>
            <code className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-amber-300 dark:border-amber-800 font-mono">
              R$ 47,90: {checkoutLink47}
            </code>
            <code className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-amber-300 dark:border-amber-800 font-mono">
              R$ 27,90: {checkoutLink27}
            </code>
          </div>
          <span className="text-amber-700 dark:text-amber-400">
            Pode colar diretamente na Kiwify, Hostinger, Vercel, Netlify ou cPanel.
          </span>
        </div>

        {/* Code Viewer */}
        <div className="flex-1 overflow-auto p-4 bg-slate-950 font-mono text-xs text-slate-300 selection:bg-emerald-500 selection:text-white">
          <pre className="whitespace-pre overflow-x-auto leading-relaxed">
            <code>{htmlCode}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 text-xs text-slate-500">
          <span>Tamanho: {(htmlCode.length / 1024).toFixed(1)} KB (Altamente otimizado)</span>
          <a
            href="/upsell-kit-vendedora.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 hover:underline"
          >
            Abrir arquivo estático puro <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
