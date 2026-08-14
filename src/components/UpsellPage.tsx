import React, { useEffect, useState, useCallback, useRef } from 'react';
import { 
  Check, 
  Gift, 
  AlertTriangle, 
  ShieldCheck, 
  Zap, 
  Lock, 
  X, 
  Flame, 
  ShoppingBag,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface UpsellPageProps {
  checkoutLink47: string;
  checkoutLink27: string;
  downsellShown: boolean;
  setDownsellShown: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  containerMode: 'desktop' | 'mobile' | 'tablet';
}

const STORAGE_KEY = 'kit_vendedora_downsell_exibido';

export const UpsellPage: React.FC<UpsellPageProps> = ({
  checkoutLink47,
  checkoutLink27,
  downsellShown,
  setDownsellShown,
  isModalOpen,
  setIsModalOpen,
  containerMode,
}) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const showNotification = (msg: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = window.setTimeout(() => setToastMessage(null), 4000);
  };

  // Função central para abrir o modal de Downsell
  const triggerDownsell = useCallback((triggerReason: string = 'intenção de saída') => {
    // Regra: O popup só aparece UMA VEZ por sessão
    const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === 'true';
    if (alreadySeen || downsellShown) {
      console.log(`[Downsell] Bloqueado: Já foi exibido nesta sessão (${triggerReason})`);
      return false;
    }

    console.log(`[Downsell] Disparado por: ${triggerReason}`);
    sessionStorage.setItem(STORAGE_KEY, 'true');
    setDownsellShown(true);
    setIsModalOpen(true);
    return true;
  }, [downsellShown, setDownsellShown, setIsModalOpen]);

  // Função para fechar o modal
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, [setIsModalOpen]);

  // ==========================================================================
  // 1. GATILHO DESKTOP: DETECÇÃO DE EXIT-INTENT VIA MOUSELEAVE (clientY <= 0)
  // ==========================================================================
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Quando o cursor sai pela parte superior do viewport
      if (e.clientY <= 0) {
        triggerDownsell('Exit-Intent Desktop (Mouseleave superior)');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [triggerDownsell]);

  // ==========================================================================
  // 2. GATILHO MOBILE: INTERCEPTAÇÃO DO BOTÃO VOLTAR VIA POPSTATE
  // ==========================================================================
  useEffect(() => {
    try {
      // Injeta um estado falso no histórico para capturar o primeiro toque em "Voltar"
      window.history.pushState({ trap: true }, document.title, window.location.href);

      const handlePopState = () => {
        const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === 'true';
        if (!alreadySeen && !downsellShown) {
          const opened = triggerDownsell('Mobile Popstate (Botão Voltar)');
          if (opened) {
            // Empurra novamente para manter o usuário na página caso decida fechar o modal
            window.history.pushState({ trap: true }, document.title, window.location.href);
          }
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    } catch (e) {
      console.warn('Erro ao configurar popstate:', e);
    }
  }, [triggerDownsell, downsellShown]);

  // ==========================================================================
  // 3. TECLA ESC PARA FECHAR O MODAL
  // ==========================================================================
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeModal]);

  // Handler para clique no link de recusa da oferta principal
  const handleDeclineMainOffer = (e: React.MouseEvent) => {
    e.preventDefault();
    const opened = triggerDownsell('Clique no link Recusar Oferta');
    if (!opened) {
      showNotification('Você já visualizou todas as ofertas especiais disponíveis.');
    }
  };

  return (
    <div className={`min-h-screen bg-[#FAF8F5] text-[#1E2229] font-sans antialiased relative transition-all duration-300 ${
      containerMode === 'mobile' ? 'max-w-[420px] mx-auto shadow-2xl my-6 rounded-3xl border-8 border-slate-800 overflow-hidden' : ''
    }`}>
      
      {/* TOAST DE NOTIFICAÇÃO DO SIMULADOR */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 text-xs font-semibold flex items-center gap-2.5 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* BARRA SUPERIOR DE ALERTA */}
      <header className="bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white text-center py-2.5 px-4 font-bold text-xs sm:text-sm tracking-wide uppercase flex items-center justify-center gap-2 shadow-md">
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-300 animate-ping"></span>
        <span className="flex items-center gap-1.5 font-extrabold tracking-wider">
          ⚠️ ATENÇÃO: NÃO RECARREGUE OU FECHE ESTA PÁGINA
        </span>
      </header>

      {/* CONTAINER PRINCIPAL */}
      <main className="max-w-[700px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <article className="bg-white border border-[#EAE6DF] rounded-2xl p-6 sm:p-9 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">
          
          {/* BADGE DE ATENÇÃO */}
          <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 font-extrabold text-xs px-3.5 py-1.5 rounded-full border border-red-200 mb-4 tracking-wider uppercase">
            <span>🛑</span> ETAPA 2 DE 2: ADICIONAL OPCIONAL
          </div>

          {/* HEADLINE PRINCIPAL */}
          <h1 className="font-extrabold text-xl sm:text-2xl lg:text-[27px] leading-[1.3] text-gray-900 mb-4 tracking-tight">
            PARA TUDO. Sua compra ainda não foi finalizada. Adicione o Kit Que Faz Você Vender Nos Próximos 7 Dias —{' '}
            <span className="text-red-600 underline decoration-red-300 decoration-2 underline-offset-4">
              Antes Que Essa Tela Feche
            </span>
          </h1>

          {/* SUBHEADLINE */}
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6 pb-6 border-b border-dashed border-gray-200">
            Você acabou de garantir a receita. Mas receita boa sem saber vender é receita parada na geladeira. Neste kit por apenas R$47,90 você recebe os scripts prontos que fazem o cliente comprar (Instagram + WhatsApp) e a receita do Bombom Mais Vendido do Brasil — pra você já sair vendendo dois produtos, não um.
          </p>

          {/* BULLETS DE BENEFÍCIOS */}
          <section className="mb-6">
            <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-3.5 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              Por que você precisa deste kit agora:
            </h2>
            <ul className="space-y-3">
              {[
                "Já teve a ideia de vender mas travou na hora de postar? Isso acaba agora — é só copiar, colar e publicar",
                "Pare de perder venda por não saber responder \"tá caro\" — você vai ter a resposta pronta",
                "Venda o dobro sem trabalhar o dobro: ofereça pudim + bombom no mesmo pedido",
                "Pareça profissional desde o primeiro post, mesmo nunca tendo vendido nada antes",
                "Elimine o \"vou pensar\" do cliente com scripts testados de fechamento",
                "Tenha uma segunda fonte de receita pronta, sem precisar criar nada do zero",
                "Comece a faturar essa semana — não em \"quando eu aprender a vender\"",
              ].map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 leading-snug">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mt-0.5 border border-emerald-300">
                    ✓
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* BLOCO "O QUE VOCÊ RECEBE" */}
          <section className="bg-gradient-to-br from-emerald-50 via-green-50/80 to-emerald-100/50 border-2 border-emerald-300 rounded-xl p-5 mb-6 shadow-sm">
            <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base text-emerald-950 mb-3.5 pb-2 border-b border-emerald-200">
              <Gift className="w-5 h-5 text-emerald-600" />
              <span>O QUE VOCÊ RECEBE:</span>
            </div>
            <ul className="space-y-2.5">
              {[
                "Scripts de Stories e Feed prontos (Instagram)",
                "Scripts de WhatsApp — do \"oi, quanto custa?\" até o fechamento",
                "Banco de respostas para as 7 objeções mais comuns",
                "Receita completa do Bombom Mais Vendido do Brasil",
                "Estratégia de combo pudim + bombom pra aumentar o valor de cada pedido",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-emerald-900 leading-snug">
                  <span className="text-emerald-600 font-bold">✅</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* BLOCO DE URGÊNCIA */}
          <aside className="bg-amber-50/90 border-l-4 border-amber-600 rounded-r-xl p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-semibold text-amber-950 leading-relaxed">
              Esta é a única vez que essa oferta vai aparecer pra você. Ela não está na área de membros, não está à venda em outro lugar, e não volta depois que você sair desta página — nem se você voltar amanhã.
            </p>
          </aside>

          {/* BLOCO DE PREÇO */}
          <section className="text-center bg-slate-50 border border-slate-200 rounded-xl p-5 mb-5 shadow-inner">
            <p className="text-xs sm:text-sm text-gray-400 line-through mb-1">
              De R$97,00
            </p>
            <div className="flex items-baseline justify-center gap-1.5 mb-1.5">
              <span className="text-lg sm:text-xl font-bold text-gray-900">R$</span>
              <span className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">47,90</span>
            </div>
            <div className="inline-block bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-bold px-3 py-0.5 rounded-full mb-2 border border-emerald-300">
              uma única vez, sem mensalidade
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-medium italic">
              "menos de R$7 por dia se você vender só 1 pudim a mais essa semana"
            </p>
          </section>

          {/* CTA PRINCIPAL */}
          <div className="space-y-3">
            <a
              href={checkoutLink47}
              id="btn-comprar-47"
              onClick={(e) => {
                if (checkoutLink47.startsWith('[')) {
                  e.preventDefault();
                  showNotification('Você clicou no botão de compra! Configure o link no topo em "Links".');
                }
              }}
              className="w-full py-4 sm:py-5 px-6 rounded-xl bg-gradient-to-b from-[#00E676] to-[#00C853] hover:from-[#00C853] hover:to-[#00B048] text-white font-extrabold text-sm sm:text-base text-center shadow-[0_8px_25px_rgba(0,200,83,0.38)] hover:shadow-[0_12px_30px_rgba(0,200,83,0.48)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 flex-shrink-0" />
              <span>SIM! QUERO VENDER MAIS RÁPIDO — ADICIONAR POR R$47,90</span>
            </a>

            {/* LINK DE RECUSA */}
            <div className="text-center pt-2">
              <button
                type="button"
                id="recusar-oferta"
                onClick={handleDeclineMainOffer}
                className="text-xs sm:text-sm text-gray-400 hover:text-gray-600 underline transition cursor-pointer max-w-[90%]"
              >
                Não, prefiro continuar sem os scripts prontos e sem a receita do bombom.
              </button>
            </div>
          </div>

          {/* SELOS DE SEGURANÇA */}
          <footer className="mt-7 pt-5 border-t border-gray-200 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-gray-500 font-medium">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Acesso Imediato</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Garantia de 7 Dias</span>
            </div>
          </footer>

        </article>
      </main>

      {/* =====================================================================
          MODAL DE DOWNSELL (R$ 27,90) COM ANIMAÇÃO FADE + SCALE
          ===================================================================== */}
      {isModalOpen && (
        <div 
          id="downsell-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="bg-white dark:bg-white w-full max-w-[460px] rounded-2xl p-6 sm:p-8 shadow-2xl border-4 border-amber-400 relative text-center transform transition-all duration-300 scale-100 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* BOTÃO FECHAR (X) */}
            <button
              type="button"
              id="fechar-downsell"
              onClick={closeModal}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* BADGE DE ÚLTIMA CHANCE */}
            <div className="inline-block bg-amber-100 text-amber-900 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wide mb-3">
              ⚠️ ÚLTIMA CHANCE
            </div>

            {/* TÍTULO DO DOWNSELL */}
            <h3 className="font-extrabold text-xl sm:text-2xl text-[#FF5722] leading-snug mb-3">
              ESPERA! Antes de sair, uma última coisa...
            </h3>

            {/* TEXTO DO DOWNSELL */}
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4 text-left">
              Tudo bem, talvez R$47,90 não caiba agora. Mas eu não quero que você fique sem os scripts que fazem vender. Por isso, SÓ NESTA TELA, você pode levar o mesmo Kit Vendedora Rápida por R$27,90 — não vai aparecer de novo.
            </p>

            {/* CARD DE PREÇO DO DOWNSELL */}
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-3.5 mb-4">
              <p className="text-xs text-gray-400 line-through">De R$47,90</p>
              <p className="text-3xl sm:text-4xl font-black text-emerald-700 tracking-tight my-0.5">
                R$ 27,90
              </p>
              <span className="text-[11px] text-gray-500 font-semibold">Oferta exclusiva de saída</span>
            </div>

            {/* BOTÃO DO DOWNSELL */}
            <a
              href={checkoutLink27}
              id="btn-comprar-27"
              onClick={(e) => {
                if (checkoutLink27.startsWith('[')) {
                  e.preventDefault();
                  showNotification('Você clicou no botão de R$ 27,90! Configure o link no topo em "Links".');
                }
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-b from-[#00E676] to-[#00C853] hover:from-[#00C853] hover:to-[#00B048] text-white font-extrabold text-base text-center shadow-[0_6px_20px_rgba(0,200,83,0.4)] flex items-center justify-center gap-2 uppercase tracking-wide transition cursor-pointer"
            >
              <span>SIM, QUERO POR R$27,90</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* LINK DISCRETO ABAIXO */}
            <div className="mt-3">
              <button
                type="button"
                id="recusar-downsell"
                onClick={closeModal}
                className="text-xs text-gray-400 hover:text-gray-600 underline cursor-pointer"
              >
                Não, obrigada. Vou continuar sem o kit.
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
