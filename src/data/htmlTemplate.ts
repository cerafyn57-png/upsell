/**
 * Template completo de arquivo único HTML + CSS + JS
 * Pronto para hospedagem e plataformas como Kiwify, Hotmart, Eduzz, etc.
 */

export const generateSingleFileHtml = (
  link47: string = 'https://pay.kiwify.com.br/0Ra5y7F',
  link27: string = 'https://pay.kiwify.com.br/vHNTXul'
) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>Aguarde! Oferta Especial - Kit Vendedora Rápida</title>
  
  <!-- Google Fonts: Poppins (Títulos) e Open Sans (Corpo) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:wght@600;700;800;900&display=swap" rel="stylesheet">

  <style>
    /* ==========================================================================
       RESET E CONFIGURAÇÕES GERAIS
       ========================================================================== */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --primary-green: #00C853;
      --primary-green-hover: #00B048;
      --primary-green-shadow: rgba(0, 200, 83, 0.4);
      --urgent-red: #E53935;
      --urgent-orange: #FF5722;
      --bg-cream: #FAF8F5;
      --card-bg: #FFFFFF;
      --text-dark: #1E2229;
      --text-muted: #5A6474;
      --text-light: #8E98A8;
      --border-color: #EAE6DF;
      --gold-accent: #FFB300;
      --font-title: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-body: 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    body {
      font-family: var(--font-body);
      background-color: var(--bg-cream);
      color: var(--text-dark);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-x: hidden;
    }

    /* Barra Superior de Alerta */
    .top-warning-bar {
      background: linear-gradient(90deg, #D32F2F 0%, #C2185B 100%);
      color: #FFFFFF;
      text-align: center;
      padding: 10px 16px;
      font-family: var(--font-title);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(211, 47, 47, 0.25);
    }

    .pulse-dot {
      width: 10px;
      height: 10px;
      background-color: #FFEB3B;
      border-radius: 50%;
      display: inline-block;
      animation: pulse 1.5s infinite ease-in-out;
    }

    @keyframes pulse {
      0% { transform: scale(0.9); opacity: 0.8; }
      50% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 10px #FFEB3B; }
      100% { transform: scale(0.9); opacity: 0.8; }
    }

    /* Container Principal */
    .container {
      max-width: 680px;
      margin: 0 auto;
      padding: 24px 18px 48px;
    }

    /* Card Principal */
    .main-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 28px 22px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    }

    /* Cabeçalho de Atenção */
    .badge-attention {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background-color: #FFEBEE;
      color: var(--urgent-red);
      font-family: var(--font-title);
      font-weight: 800;
      font-size: 13px;
      padding: 6px 14px;
      border-radius: 50px;
      border: 1px solid #FFCDD2;
      margin-bottom: 16px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* Headline Principal */
    .main-headline {
      font-family: var(--font-title);
      font-size: 24px;
      font-weight: 800;
      line-height: 1.28;
      color: #111827;
      margin-bottom: 16px;
      letter-spacing: -0.5px;
    }

    .main-headline .highlight-red {
      color: var(--urgent-red);
      display: inline;
    }

    /* Subheadline */
    .main-subheadline {
      font-size: 16px;
      color: #374151;
      line-height: 1.65;
      margin-bottom: 24px;
      padding-bottom: 20px;
      border-bottom: 1px dashed var(--border-color);
    }

    /* Seção de Bullets */
    .section-title {
      font-family: var(--font-title);
      font-size: 18px;
      font-weight: 700;
      color: #1F2937;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bullet-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 24px;
    }

    .bullet-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 15px;
      color: #374151;
      line-height: 1.5;
    }

    .check-icon {
      flex-shrink: 0;
      width: 22px;
      height: 22px;
      background-color: #E8F5E9;
      color: #2E7D32;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 13px;
      margin-top: 2px;
      border: 1px solid #C8E6C9;
    }

    /* Bloco "O QUE VOCÊ RECEBE" */
    .package-box {
      background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%);
      border: 2px solid #86EFAC;
      border-radius: 14px;
      padding: 20px 18px;
      margin-bottom: 24px;
    }

    .package-header {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-title);
      font-size: 17px;
      font-weight: 800;
      color: #14532D;
      margin-bottom: 14px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(22, 101, 52, 0.15);
    }

    .package-header .gift-icon {
      font-size: 22px;
    }

    .package-items {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .package-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14.5px;
      font-weight: 600;
      color: #166534;
      line-height: 1.45;
    }

    /* Bloco de Urgência */
    .urgency-box {
      background: #FFF7ED;
      border-left: 4px solid var(--urgent-orange);
      border-radius: 0 12px 12px 0;
      padding: 16px 18px;
      margin-bottom: 24px;
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .urgency-icon {
      font-size: 22px;
      flex-shrink: 0;
      line-height: 1;
    }

    .urgency-text {
      font-size: 14px;
      font-weight: 600;
      color: #9A3412;
      line-height: 1.55;
    }

    /* Bloco de Preço */
    .pricing-box {
      text-align: center;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 22px 16px;
      margin-bottom: 20px;
    }

    .old-price {
      font-size: 15px;
      color: var(--text-light);
      text-decoration: line-through;
      margin-bottom: 4px;
    }

    .current-price-wrap {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 6px;
      margin-bottom: 6px;
    }

    .price-currency {
      font-family: var(--font-title);
      font-size: 20px;
      font-weight: 700;
      color: #111827;
    }

    .price-value {
      font-family: var(--font-title);
      font-size: 42px;
      font-weight: 900;
      color: #111827;
      line-height: 1;
      letter-spacing: -1px;
    }

    .price-badge {
      display: inline-block;
      background: #ECFDF5;
      color: #065F46;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 20px;
      margin-bottom: 8px;
      border: 1px solid #A7F3D0;
    }

    .price-support {
      font-size: 13.5px;
      color: #4B5563;
      font-weight: 600;
    }

    /* CTA Principal */
    .cta-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background: linear-gradient(180deg, #00E676 0%, var(--primary-green) 100%);
      color: #FFFFFF;
      font-family: var(--font-title);
      font-size: 16px;
      font-weight: 800;
      text-align: center;
      text-decoration: none;
      padding: 20px 24px;
      border-radius: 12px;
      border: none;
      cursor: pointer;
      box-shadow: 0 8px 24px var(--primary-green-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.4);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      line-height: 1.35;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      animation: ctaPulse 2s infinite;
    }

    .cta-button:hover {
      background: linear-gradient(180deg, #00C853 0%, var(--primary-green-hover) 100%);
      transform: translateY(-2px);
      box-shadow: 0 12px 28px rgba(0, 200, 83, 0.5);
    }

    .cta-button:active {
      transform: translateY(1px);
    }

    @keyframes ctaPulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }

    /* Link de Recusa */
    .decline-link-wrap {
      text-align: center;
      margin-top: 18px;
    }

    .decline-link {
      font-size: 13.5px;
      color: var(--text-light);
      text-decoration: underline;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px 12px;
      font-family: var(--font-body);
      transition: color 0.2s ease;
      display: inline-block;
      max-width: 90%;
    }

    .decline-link:hover {
      color: var(--text-muted);
    }

    /* Selos de Segurança */
    .security-badges {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid var(--border-color);
      font-size: 12px;
      color: var(--text-muted);
      font-weight: 600;
      flex-wrap: wrap;
    }

    .security-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* ==========================================================================
       MODAL DE DOWNSELL (EXIT-INTENT)
       ========================================================================== */
    .downsell-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 99999;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s;
    }

    .downsell-overlay.active {
      opacity: 1;
      visibility: visible;
    }

    .downsell-modal {
      background: #FFFFFF;
      width: 100%;
      max-width: 480px;
      border-radius: 16px;
      padding: 28px 24px;
      position: relative;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
      transform: scale(0.92) translateY(12px);
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      border: 3px solid #FFCC80;
      text-align: center;
    }

    .downsell-overlay.active .downsell-modal {
      transform: scale(1) translateY(0);
    }

    .downsell-close-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 32px;
      height: 32px;
      background: #F1F5F9;
      border: none;
      border-radius: 50%;
      font-size: 18px;
      color: #64748B;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s, color 0.2s;
    }

    .downsell-close-btn:hover {
      background: #E2E8F0;
      color: #0F172A;
    }

    .downsell-alert-badge {
      display: inline-block;
      background: #FFF3E0;
      color: #E65100;
      font-family: var(--font-title);
      font-weight: 800;
      font-size: 12px;
      padding: 4px 12px;
      border-radius: 20px;
      margin-bottom: 12px;
      text-transform: uppercase;
      border: 1px solid #FFE082;
    }

    .downsell-title {
      font-family: var(--font-title);
      font-size: 22px;
      font-weight: 800;
      color: var(--urgent-orange);
      line-height: 1.25;
      margin-bottom: 12px;
    }

    .downsell-text {
      font-size: 14.5px;
      color: #374151;
      line-height: 1.6;
      margin-bottom: 18px;
      text-align: left;
    }

    .downsell-pricing-card {
      background: #F8FAFC;
      border: 1px dashed #CBD5E1;
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 18px;
    }

    .downsell-old-price {
      font-size: 14px;
      color: var(--text-light);
      text-decoration: line-through;
    }

    .downsell-new-price {
      font-family: var(--font-title);
      font-size: 36px;
      font-weight: 900;
      color: #15803D;
      line-height: 1;
      margin: 4px 0;
    }

    .downsell-cta-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background: linear-gradient(180deg, #00E676 0%, var(--primary-green) 100%);
      color: #FFFFFF;
      font-family: var(--font-title);
      font-size: 17px;
      font-weight: 800;
      text-align: center;
      text-decoration: none;
      padding: 16px 20px;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      box-shadow: 0 6px 20px var(--primary-green-shadow);
      line-height: 1.3;
      text-transform: uppercase;
      transition: transform 0.15s ease;
    }

    .downsell-cta-btn:hover {
      transform: translateY(-2px);
    }

    .downsell-dismiss-link {
      display: inline-block;
      margin-top: 14px;
      font-size: 13px;
      color: #94A3B8;
      text-decoration: underline;
      background: none;
      border: none;
      cursor: pointer;
      font-family: var(--font-body);
    }

    .downsell-dismiss-link:hover {
      color: #64748B;
    }

    /* ==========================================================================
       MEDIA QUERIES RESPONSIVAS (MOBILE-FIRST)
       ========================================================================== */
    @media (min-width: 640px) {
      .container {
        padding: 36px 20px 60px;
      }
      .main-card {
        padding: 36px 32px;
      }
      .main-headline {
        font-size: 28px;
      }
      .main-subheadline {
        font-size: 17px;
      }
      .cta-button {
        font-size: 18px;
        padding: 22px 28px;
      }
    }
  </style>
</head>
<body>

  <!-- BARRA DE ALERTA DE TOPO -->
  <header class="top-warning-bar">
    <span class="pulse-dot"></span>
    <span>⚠️ ATENÇÃO: NÃO RECARREGUE OU FECHE ESTA PÁGINA</span>
  </header>

  <!-- CONTAINER PRINCIPAL -->
  <main class="container">
    <article class="main-card">
      
      <!-- BADGE DE ATENÇÃO -->
      <div class="badge-attention">
        <span>🛑</span> ETAPA 2 DE 2: ADICIONAL OPCIONAL
      </div>

      <!-- HEADLINE PRINCIPAL -->
      <h1 class="main-headline">
        PARA TUDO. Sua compra ainda não foi finalizada. Adicione o Kit Que Faz Você Vender Nos Próximos 7 Dias — <span class="highlight-red">Antes Que Essa Tela Feche</span>
      </h1>

      <!-- SUBHEADLINE -->
      <p class="main-subheadline">
        Você acabou de garantir a receita. Mas receita boa sem saber vender é receita parada na geladeira. Neste kit por apenas R$47,90 você recebe os scripts prontos que fazem o cliente comprar (Instagram + WhatsApp) e a receita do Bombom Mais Vendido do Brasil — pra você já sair vendendo dois produtos, não um.
      </p>

      <!-- BULLETS DE BENEFÍCIOS -->
      <section>
        <h2 class="section-title">Por que você precisa deste kit agora:</h2>
        <ul class="bullet-list">
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Já teve a ideia de vender mas travou na hora de postar? Isso acaba agora — é só copiar, colar e publicar</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Pare de perder venda por não saber responder "tá caro" — você vai ter a resposta pronta</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Venda o dobro sem trabalhar o dobro: ofereça pudim + bombom no mesmo pedido</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Pareça profissional desde o primeiro post, mesmo nunca tendo vendido nada antes</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Elimine o "vou pensar" do cliente com scripts testados de fechamento</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Tenha uma segunda fonte de receita pronta, sem precisar criar nada do zero</span>
          </li>
          <li class="bullet-item">
            <span class="check-icon">✓</span>
            <span>Comece a faturar essa semana — não em "quando eu aprender a vender"</span>
          </li>
        </ul>
      </section>

      <!-- BLOCO "O QUE VOCÊ RECEBE" -->
      <section class="package-box">
        <div class="package-header">
          <span class="gift-icon">🎁</span>
          <span>O QUE VOCÊ RECEBE:</span>
        </div>
        <ul class="package-items">
          <li class="package-item">
            <span>✅</span>
            <span>Scripts de Stories e Feed prontos (Instagram)</span>
          </li>
          <li class="package-item">
            <span>✅</span>
            <span>Scripts de WhatsApp — do "oi, quanto custa?" até o fechamento</span>
          </li>
          <li class="package-item">
            <span>✅</span>
            <span>Banco de respostas para as 7 objeções mais comuns</span>
          </li>
          <li class="package-item">
            <span>✅</span>
            <span>Receita completa do Bombom Mais Vendido do Brasil</span>
          </li>
          <li class="package-item">
            <span>✅</span>
            <span>Estratégia de combo pudim + bombom pra aumentar o valor de cada pedido</span>
          </li>
        </ul>
      </section>

      <!-- BLOCO DE URGÊNCIA -->
      <aside class="urgency-box">
        <span class="urgency-icon">⚠️</span>
        <p class="urgency-text">
          Esta é a única vez que essa oferta vai aparecer pra você. Ela não está na área de membros, não está à venda em outro lugar, e não volta depois que você sair desta página — nem se você voltar amanhã.
        </p>
      </aside>

      <!-- BLOCO DE PREÇO -->
      <section class="pricing-box">
        <p class="old-price">De R$97,00</p>
        <div class="current-price-wrap">
          <span class="price-currency">R$</span>
          <span class="price-value">47,90</span>
        </div>
        <div class="price-badge">uma única vez, sem mensalidade</div>
        <p class="price-support">"menos de R$7 por dia se você vender só 1 pudim a mais essa semana"</p>
      </section>

      <!-- CTA PRINCIPAL -->
      <a href="${link47}" target="_top" rel="noopener noreferrer" class="cta-button" id="btn-comprar-47">
        SIM! QUERO VENDER MAIS RÁPIDO — ADICIONAR POR R$47,90
      </a>

      <!-- LINK DE RECUSA (ACIONA O DOWNSELL) -->
      <div class="decline-link-wrap">
        <button type="button" class="decline-link" id="recusar-oferta">
          Não, prefiro continuar sem os scripts prontos e sem a receita do bombom.
        </button>
      </div>

      <!-- SELOS DE GARANTIA E SEGURANÇA -->
      <footer class="security-badges">
        <div class="security-item">
          <span>🔒</span> Compra 100% Segura
        </div>
        <div class="security-item">
          <span>⚡</span> Acesso Imediato
        </div>
        <div class="security-item">
          <span>🛡️</span> Garantia Incondicional de 7 Dias
        </div>
      </footer>

    </article>
  </main>

  <!-- ==========================================================================
       MODAL DE DOWNSELL (OFERTA ESPECIAL DE R$ 27,90)
       ========================================================================== -->
  <div class="downsell-overlay" id="downsell-modal" aria-hidden="true" role="dialog">
    <div class="downsell-modal">
      <button type="button" class="downsell-close-btn" id="fechar-downsell" aria-label="Fechar">&times;</button>
      
      <span class="downsell-alert-badge">⚠️ ÚLTIMA CHANCE</span>
      <h3 class="downsell-title">ESPERA! Antes de sair, uma última coisa...</h3>
      
      <p class="downsell-text">
        Tudo bem, talvez R$47,90 não caiba agora. Mas eu não quero que você fique sem os scripts que fazem vender. Por isso, SÓ NESTA TELA, você pode levar o mesmo Kit Vendedora Rápida por R$27,90 — não vai aparecer de novo.
      </p>

      <div class="downsell-pricing-card">
        <p class="downsell-old-price">De R$47,90</p>
        <p class="downsell-new-price">R$ 27,90</p>
      </div>

      <!-- Botão Downsell R$27,90 -->
      <a href="${link27}" target="_top" rel="noopener noreferrer" class="downsell-cta-btn" id="btn-comprar-27">
        SIM, QUERO POR R$27,90
      </a>

      <div>
        <button type="button" class="downsell-dismiss-link" id="recusar-downsell">
          Não, obrigada. Vou continuar sem o kit.
        </button>
      </div>
    </div>
  </div>

  <!-- ==========================================================================
       JAVASCRIPT: SISTEMA DE EXIT-INTENT, MOBILE POPSTATE E SESSÃO
       ========================================================================== -->
  <script>
    (function() {
      // ----------------------------------------------------------------------
      // 1. VARIÁVEIS DE CONTROLE DE SESSÃO
      // ----------------------------------------------------------------------
      // Chave para armazenar se o downsell já foi apresentado nesta sessão
      var STORAGE_KEY = 'kit_vendedora_downsell_exibido';
      
      // Verifica se já foi mostrado anteriormente na sessão atual
      var downsellJaMostrado = sessionStorage.getItem(STORAGE_KEY) === 'true';

      // Elementos do DOM
      var modalOverlay = document.getElementById('downsell-modal');
      var btnRecusarOferta = document.getElementById('recusar-oferta');
      var btnFecharDownsell = document.getElementById('fechar-downsell');
      var btnRecusarDownsell = document.getElementById('recusar-downsell');

      // ----------------------------------------------------------------------
      // 2. FUNÇÃO PARA EXIBIR O POPUP DE DOWNSELL
      // ----------------------------------------------------------------------
      function abrirDownsell() {
        // Se já foi mostrado nesta sessão, não exibe novamente
        if (downsellJaMostrado) {
          return false;
        }

        // Marca como mostrado na sessão para garantir regra de exibição única
        downsellJaMostrado = true;
        sessionStorage.setItem(STORAGE_KEY, 'true');

        // Exibe o modal com classe ativa para disparo da animação CSS
        if (modalOverlay) {
          modalOverlay.classList.add('active');
          modalOverlay.setAttribute('aria-hidden', 'false');
        }
        return true;
      }

      // ----------------------------------------------------------------------
      // 3. FUNÇÃO PARA FECHAR O POPUP DE DOWNSELL
      // ----------------------------------------------------------------------
      function fecharDownsell() {
        if (modalOverlay) {
          modalOverlay.classList.remove('active');
          modalOverlay.setAttribute('aria-hidden', 'true');
        }
      }

      // ----------------------------------------------------------------------
      // 4. GATILHO DESKTOP: DETECÇÃO DE SAÍDA DO CURSOR (MOUSELEAVE)
      // Dispara quando o cursor se move para cima (clientY <= 0), indicando
      // intenção de fechar a aba ou mudar de URL.
      // ----------------------------------------------------------------------
      document.addEventListener('mouseleave', function(e) {
        if (e.clientY <= 0 && !downsellJaMostrado) {
          abrirDownsell();
        }
      });

      // ----------------------------------------------------------------------
      // 5. GATILHO MOBILE: INTERCEPTAÇÃO DO BOTÃO VOLTAR VIA POPSTATE
      // Adiciona um estado no histórico para "prender" a primeira volta do navegador.
      // Ao tocar em 'Voltar', o popstate dispara antes da saída e exibe o modal.
      // ----------------------------------------------------------------------
      try {
        // Insere estado dummy no histórico do navegador
        window.history.pushState({ downsellTrap: true }, document.title, window.location.href);

        window.addEventListener('popstate', function(event) {
          // Se o downsell ainda não foi mostrado, intercepta a saída e exibe o modal
          if (!downsellJaMostrado) {
            var exibiu = abrirDownsell();
            if (exibiu) {
              // Empurra novamente para manter a página caso queira fechar e continuar
              window.history.pushState({ downsellTrap: true }, document.title, window.location.href);
            }
          }
          // Se já foi exibido anteriormente, o navegador segue o fluxo normal de volta
        });
      } catch (err) {
        console.warn('Popstate handling fallback:', err);
      }

      // ----------------------------------------------------------------------
      // 6. GATILHO DIRETO: CLIQUE NO LINK DE RECUSA DA OFERTA PRINCIPAL
      // ----------------------------------------------------------------------
      if (btnRecusarOferta) {
        btnRecusarOferta.addEventListener('click', function(e) {
          e.preventDefault();
          if (!downsellJaMostrado) {
            abrirDownsell();
          } else {
            // Se já viu o downsell anteriormente, redireciona ou avisa
            alert('Você já conferiu todas as nossas ofertas especiais. Redirecionando...');
          }
        });
      }

      // ----------------------------------------------------------------------
      // 7. EVENTOS DE FECHAMENTO DO MODAL
      // ----------------------------------------------------------------------
      // Botão X de fechar
      if (btnFecharDownsell) {
        btnFecharDownsell.addEventListener('click', function() {
          fecharDownsell();
        });
      }

      // Link de recusa dentro do modal
      if (btnRecusarDownsell) {
        btnRecusarDownsell.addEventListener('click', function() {
          fecharDownsell();
        });
      }

      // Fechar ao clicar fora da caixa do modal (no backdrop)
      if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
          if (e.target === modalOverlay) {
            fecharDownsell();
          }
        });
      }

      // Fechar com tecla ESC
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
          fecharDownsell();
        }
      });
    })();
  </script>
</body>
</html>`;
