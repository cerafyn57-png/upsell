/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import { 
  MessageCircle, 
  Instagram, 
  Gift, 
  Check, 
  ShieldAlert, 
  Lock, 
  Zap, 
  ShieldCheck, 
  X, 
  ArrowRight 
} from 'lucide-react';
import { ProductMockup } from './components/ProductMockup';

const STORAGE_KEY = 'kit_vendedora_downsell_exibido';
const CHECKOUT_47 = 'https://pay.kiwify.com.br/0Ra5y7F';
const CHECKOUT_27 = 'https://pay.kiwify.com.br/vHNTXul';

export default function App() {
  const [downsellShown, setDownsellShown] = useState<boolean>(() => {
    return sessionStorage.getItem(STORAGE_KEY) === 'true';
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Função central para abrir o modal de Downsell
  const triggerDownsell = useCallback(() => {
    const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === 'true';
    if (alreadySeen || downsellShown) {
      return false;
    }

    sessionStorage.setItem(STORAGE_KEY, 'true');
    setDownsellShown(true);
    setIsModalOpen(true);
    return true;
  }, [downsellShown]);

  // Função para fechar o modal
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // 1. GATILHO DESKTOP: EXIT-INTENT (MOUSELEAVE NO TOPO)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !downsellShown) {
        triggerDownsell();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [triggerDownsell, downsellShown]);

  // 2. GATILHO MOBILE: CAPTURA DO BOTÃO VOLTAR
  useEffect(() => {
    try {
      window.history.pushState({ trap: true }, document.title, window.location.href);

      const handlePopState = () => {
        const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === 'true';
        if (!alreadySeen && !downsellShown) {
          const opened = triggerDownsell();
          if (opened) {
            window.history.pushState({ trap: true }, document.title, window.location.href);
          }
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    } catch (e) {
      console.warn('Popstate handling fallback:', e);
    }
  }, [triggerDownsell, downsellShown]);

  // 3. FECHAR COM ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeModal]);

  // Redirecionamento forçado para escapar de eventuais iframes
  const handleRedirect = (url: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      if (window.top && window.top !== window) {
        window.top.location.href = url;
        e.preventDefault();
      }
    } catch {
      // continua com href padrão
    }
  };

  // Handler para link de recusa da oferta principal
  const handleDeclineMainOffer = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!downsellShown) {
      triggerDownsell();
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#E0E0E0] font-sans antialiased selection:bg-[#E5A93C] selection:text-black">
      
      {/* 1. BARRA SUPERIOR DE ALERTA (DOURADO / MOSTARDA) */}
      <header className="bg-[#D4A034] text-black text-center py-2.5 px-3 font-extrabold text-[11px] sm:text-xs md:text-sm tracking-wide uppercase shadow-lg flex items-center justify-center gap-1.5 sticky top-0 z-40">
        <span>⚠️</span>
        <span>ATENÇÃO: OFERTA EXCLUSIVA PARA QUEM ACABOU DE GARANTIR A RECEITA DO PUDIM</span>
      </header>

      {/* CONTAINER CENTRAL PRINCIPAL */}
      <main className="max-w-[580px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* BADGE ETAPA 2 DE 2 */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[#17140E] text-[#E5A93C] font-extrabold text-xs sm:text-sm px-4 py-1.5 rounded-full border border-[#D4A034]/40 tracking-wider uppercase shadow-[0_0_15px_rgba(212,160,52,0.15)]">
            <span>🎁</span>
            <span>ETAPA 2 DE 2 — ADICIONAL OPCIONAL</span>
          </div>
        </div>

        {/* HEADLINE PRINCIPAL */}
        <h1 className="text-center font-black text-2xl sm:text-3xl md:text-[34px] leading-[1.25] text-white mb-5 tracking-tight">
          Leve o{' '}
          <span className="text-[#E5A93C] drop-shadow-[0_2px_10px_rgba(229,169,60,0.3)]">
            Kit Vendedora Profissional
          </span>{' '}
          e comece a vender nos próximos 7 dias
        </h1>

        {/* SUBHEADLINE */}
        <p className="text-center text-sm sm:text-base text-gray-300 leading-relaxed mb-6 font-normal max-w-lg mx-auto">
          Você já tem a receita. Agora falta só o que falar para o cliente comprar. Scripts prontos para Instagram + WhatsApp e a receita do Bombom Mais Vendido do Brasil como bônus.
        </p>

        {/* MOCKUP 3D DO PRODUTO (LIVRO + SMARTPHONE DOURADO) */}
        <ProductMockup />

        {/* BOTÃO CTA 1 */}
        <div className="mt-6 mb-3">
          <a
            href={CHECKOUT_47}
            target="_top"
            rel="noopener noreferrer"
            onClick={handleRedirect(CHECKOUT_47)}
            id="btn-comprar-47-topo"
            className="w-full py-4 sm:py-5 px-6 rounded-2xl bg-gradient-to-b from-[#F2C566] via-[#E5A93C] to-[#C88A22] hover:from-[#FAD88A] hover:to-[#B57816] text-black font-black text-sm sm:text-base md:text-lg text-center shadow-[0_10px_35px_rgba(229,169,60,0.45)] hover:shadow-[0_15px_40px_rgba(229,169,60,0.6)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer border border-[#FFE194]/60"
          >
            <span>QUERO MEU KIT AGORA — R$47,90</span>
          </a>
        </div>

        {/* TEXTO DE APOIO & LINK DE RECUSA */}
        <div className="text-center space-y-2 mb-12">
          <p className="text-xs text-gray-400 font-medium">
            Pagamento único • Sem mensalidade • Acesso imediato
          </p>
          <div>
            <button
              type="button"
              onClick={handleDeclineMainOffer}
              className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-4 cursor-pointer transition max-w-[95%] text-center"
            >
              Não, prefiro continuar sem os scripts e sem a receita bônus.
            </button>
          </div>
        </div>

        {/* =================================================================
            SEÇÃO: O QUE VOCÊ RECEBE NO KIT VENDEDORA PROFISSIONAL
            ================================================================= */}
        <section className="mb-14">
          <h2 className="text-center font-black text-xl sm:text-2xl text-white mb-6 tracking-tight">
            O que você recebe no{' '}
            <span className="text-[#E5A93C]">Kit Vendedora Profissional</span>
          </h2>

          <div className="space-y-4">
            {/* Card 1: WhatsApp */}
            <article className="bg-[#121212] border border-[#262626] hover:border-[#E5A93C]/40 rounded-2xl p-5 sm:p-6 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#231C11] border border-[#E5A93C]/30 flex items-center justify-center mb-3.5 text-[#E5A93C]">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base sm:text-lg text-white mb-1.5">
                Scripts de WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Do "oi, quanto custa?" até o fechamento. Respostas prontas para objeções como "tá caro" e "vou pensar".
              </p>
            </article>

            {/* Card 2: Instagram */}
            <article className="bg-[#121212] border border-[#262626] hover:border-[#E5A93C]/40 rounded-2xl p-5 sm:p-6 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#231C11] border border-[#E5A93C]/30 flex items-center justify-center mb-3.5 text-[#E5A93C]">
                <Instagram className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base sm:text-lg text-white mb-1.5">
                Scripts de Instagram
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Stories e feed prontos para postar. Pareça profissional desde o primeiro dia, sem criar conteúdo do zero.
              </p>
            </article>

            {/* Card 3: Receita Bombom */}
            <article className="bg-[#121212] border border-[#262626] hover:border-[#E5A93C]/40 rounded-2xl p-5 sm:p-6 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#231C11] border border-[#E5A93C]/30 flex items-center justify-center mb-3.5 text-[#E5A93C]">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base sm:text-lg text-white mb-1.5">
                Receita do Bombom Bônus
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                A receita do Bombom Mais Vendido do Brasil. Venda pudim + bombom no mesmo pedido e dobre seu ticket médio.
              </p>
            </article>
          </div>
        </section>

        {/* =================================================================
            SEÇÃO: POR QUE VOCÊ PRECISA DISSO AGORA
            ================================================================= */}
        <section className="mb-14">
          <h2 className="text-center font-black text-xl sm:text-2xl text-white mb-6 tracking-tight">
            Por que você precisa disso agora
          </h2>

          <div className="space-y-3.5 mb-6">
            {[
              "Receita boa parada na geladeira não gera dinheiro — você precisa saber vender.",
              "Chega de travar na hora de responder o cliente. É só copiar, colar e enviar.",
              "Pare de perder vendas por não saber lidar com objeções.",
              "Venda o dobro sem trabalhar o dobro com a estratégia de combo pudim + bombom.",
              "Comece a faturar essa semana — não \"quando eu aprender a vender\".",
            ].map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-200 leading-snug">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0E381E] border border-emerald-500 text-emerald-400 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          {/* CARD DE URGÊNCIA */}
          <div className="bg-[#18140B] border border-[#E5A93C]/40 rounded-2xl p-4 sm:p-5 shadow-lg">
            <p className="text-xs sm:text-sm text-[#F5C775] leading-relaxed font-medium">
              <span className="font-extrabold text-[#E5A93C]">⚠️ Esta é a única vez que essa oferta aparece para você.</span>{' '}
              Ela não está na área de membros, não está à venda em outro lugar e não volta depois que você sair desta página — nem se voltar amanhã.
            </p>
          </div>
        </section>

        {/* =================================================================
            SEÇÃO: INVESTIMENTO ÚNICO (PREÇO)
            ================================================================= */}
        <section className="mb-14">
          <h2 className="text-center font-black text-xl sm:text-2xl text-white mb-6 tracking-tight">
            Investimento <span className="text-[#E5A93C]">único</span>
          </h2>

          <div className="bg-[#121212] border border-[#2B271F] rounded-3xl p-6 sm:p-8 text-center shadow-[0_10px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
            <p className="text-xs sm:text-sm text-gray-500 line-through mb-1">
              De R$97,00
            </p>
            
            <div className="flex items-baseline justify-center gap-1.5 mb-2">
              <span className="text-lg sm:text-xl font-extrabold text-[#E5A93C]">R$</span>
              <span className="text-4xl sm:text-5xl font-black text-[#F3CA68] tracking-tight">47,90</span>
            </div>

            <div className="inline-block bg-[#0A2614] border border-[#166534] text-[#4ADE80] text-[11px] sm:text-xs font-bold px-3.5 py-1 rounded-full mb-3 uppercase tracking-wider">
              uma única vez, sem mensalidade
            </div>

            <p className="text-xs text-gray-400 font-medium mb-6">
              Menos de R$7 por dia se você vender só 1 pudim a mais essa semana.
            </p>

            <a
              href={CHECKOUT_47}
              target="_top"
              rel="noopener noreferrer"
              onClick={handleRedirect(CHECKOUT_47)}
              id="btn-comprar-47-pricing"
              className="w-full py-4 sm:py-4.5 px-6 rounded-2xl bg-gradient-to-b from-[#F2C566] via-[#E5A93C] to-[#C88A22] hover:from-[#FAD88A] hover:to-[#B57816] text-black font-black text-sm sm:text-base text-center shadow-[0_8px_30px_rgba(229,169,60,0.4)] hover:shadow-[0_12px_35px_rgba(229,169,60,0.55)] transition-all flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer border border-[#FFE194]/60"
            >
              <span>QUERO MEU KIT AGORA — R$47,90</span>
            </a>
          </div>
        </section>

        {/* =================================================================
            SEÇÃO: GARANTIA INCONDICIONAL DE 7 DIAS
            ================================================================= */}
        <section className="mb-14">
          <div className="bg-[#121212] border border-[#262626] rounded-2xl p-5 sm:p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-red-950/40 border border-red-500/40 flex items-center justify-center flex-shrink-0 text-red-400 mt-0.5">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white mb-1">
                Garantia incondicional de 7 dias
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Se você achar que o kit não vale 10x o investimento, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            SEÇÃO: PERGUNTAS FREQUENTES (FAQ)
            ================================================================= */}
        <section className="mb-14">
          <h2 className="text-center font-black text-xl sm:text-2xl text-white mb-6 tracking-tight">
            Perguntas frequentes
          </h2>

          <div className="space-y-3.5">
            {/* FAQ 1 */}
            <article className="bg-[#121212] border border-[#242424] rounded-2xl p-5">
              <h3 className="font-extrabold text-sm sm:text-base text-white mb-2">
                O que é o Kit Vendedora Profissional?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                É um pacote com scripts prontos de venda para Instagram e WhatsApp, banco de respostas para objeções e a receita do Bombom Mais Vendido do Brasil como bônus.
              </p>
            </article>

            {/* FAQ 2 */}
            <article className="bg-[#121212] border border-[#242424] rounded-2xl p-5">
              <h3 className="font-extrabold text-sm sm:text-base text-white mb-2">
                Vou receber tudo na hora?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Sim. Assim que o pagamento for confirmado, você recebe o acesso imediato por e-mail.
              </p>
            </article>

            {/* FAQ 3 */}
            <article className="bg-[#121212] border border-[#242424] rounded-2xl p-5">
              <h3 className="font-extrabold text-sm sm:text-base text-white mb-2">
                Preciso ter experiência com vendas?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Não. Os scripts foram feitos para quem nunca vendeu nada antes. É só seguir o passo a passo.
              </p>
            </article>

            {/* FAQ 4 */}
            <article className="bg-[#121212] border border-[#242424] rounded-2xl p-5">
              <h3 className="font-extrabold text-sm sm:text-base text-white mb-2">
                E se eu não gostar?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Você tem 7 dias de garantia incondicional. Se não achar que valeu a pena, devolvemos seu dinheiro.
              </p>
            </article>
          </div>
        </section>

        {/* =================================================================
            SEÇÃO: ÚLTIMA CHANCE (CTA FINAL)
            ================================================================= */}
        <section className="text-center pt-2 pb-6">
          <h2 className="font-black text-xl sm:text-2xl text-white mb-6 tracking-tight">
            Última chance de levar o{' '}
            <span className="text-[#E5A93C]">Kit Vendedora Profissional</span>
          </h2>

          <a
            href={CHECKOUT_47}
            target="_top"
            rel="noopener noreferrer"
            onClick={handleRedirect(CHECKOUT_47)}
            id="btn-comprar-47-final"
            className="w-full py-4 sm:py-5 px-6 rounded-2xl bg-gradient-to-b from-[#F2C566] via-[#E5A93C] to-[#C88A22] hover:from-[#FAD88A] hover:to-[#B57816] text-black font-black text-sm sm:text-base md:text-lg text-center shadow-[0_10px_35px_rgba(229,169,60,0.45)] hover:shadow-[0_15px_40px_rgba(229,169,60,0.6)] transition-all flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer border border-[#FFE194]/60 mb-4"
          >
            <span>QUERO MEU KIT AGORA — R$47,90</span>
          </a>

          <button
            type="button"
            onClick={handleDeclineMainOffer}
            className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-4 cursor-pointer transition mb-8 inline-block"
          >
            Não, prefiro continuar sem o kit.
          </button>

          {/* SELOS DE SEGURANÇA */}
          <footer className="pt-6 border-t border-[#1C1C1C] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-gray-400 font-medium">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>Compra 100% segura</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>Garantia de 7 dias</span>
            </div>
          </footer>
        </section>

      </main>

      {/* =====================================================================
          MODAL DE DOWNSELL (R$ 27,90) - TEMA ESCURO COM TOQUE DOURADO
          ===================================================================== */}
      {isModalOpen && (
        <div 
          id="downsell-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="bg-[#111111] w-full max-w-[460px] rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.95)] border-2 border-[#E5A93C] relative text-center transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* BOTÃO FECHAR (X) */}
            <button
              type="button"
              id="fechar-downsell"
              onClick={closeModal}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] text-gray-400 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* BADGE DE ÚLTIMA CHANCE */}
            <div className="inline-block bg-[#261E10] text-[#E5A93C] text-xs font-extrabold px-3.5 py-1 rounded-full border border-[#E5A93C]/50 uppercase tracking-wider mb-3">
              ⚠️ ÚLTIMA CHANCE
            </div>

            {/* TÍTULO DO DOWNSELL */}
            <h3 className="font-black text-xl sm:text-2xl text-white leading-snug mb-3">
              ESPERA! Antes de sair, uma{' '}
              <span className="text-[#E5A93C]">última coisa...</span>
            </h3>

            {/* TEXTO DO DOWNSELL */}
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4 text-left">
              Tudo bem, talvez R$47,90 não caiba agora. Mas eu não quero que você fique sem os scripts que fazem vender. Por isso, SÓ NESTA TELA, você pode levar o mesmo <strong className="text-white">Kit Vendedora Profissional por R$27,90</strong> — não vai aparecer de novo.
            </p>

            {/* CARD DE PREÇO DO DOWNSELL */}
            <div className="bg-[#1A1814] border border-dashed border-[#E5A93C]/40 rounded-2xl p-4 mb-4">
              <p className="text-xs text-gray-500 line-through">De R$47,90</p>
              <p className="text-3xl sm:text-4xl font-black text-[#F3CA68] tracking-tight my-0.5">
                R$ 27,90
              </p>
              <span className="text-[11px] text-gray-400 font-semibold">Oferta exclusiva de saída</span>
            </div>

            {/* BOTÃO DO DOWNSELL */}
            <a
              href={CHECKOUT_27}
              target="_top"
              rel="noopener noreferrer"
              onClick={handleRedirect(CHECKOUT_27)}
              id="btn-comprar-27"
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-b from-[#F2C566] via-[#E5A93C] to-[#C88A22] hover:from-[#FAD88A] hover:to-[#B57816] text-black font-black text-base text-center shadow-[0_8px_25px_rgba(229,169,60,0.5)] flex items-center justify-center gap-2 uppercase tracking-wide transition cursor-pointer border border-[#FFE194]/60"
            >
              <span>SIM, QUERO POR R$27,90</span>
              <ArrowRight className="w-4 h-4 text-black stroke-[3]" />
            </a>

            {/* LINK DISCRETO ABAIXO */}
            <div className="mt-3.5">
              <button
                type="button"
                id="recusar-downsell"
                onClick={closeModal}
                className="text-xs text-gray-500 hover:text-gray-300 underline cursor-pointer"
              >
                Não, obrigada. Vou continuar sem o kit.
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
