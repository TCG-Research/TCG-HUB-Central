/* Aviso Legal / Disclaimer do TCG Research Hub — rodapé padrão de TODAS as páginas (PT e EN).
   Uso: <script src="disclaimer.js"></script> logo antes de </body>.
   Em páginas de outros repositórios do mesmo domínio (Fenabrave, notícias), usar o caminho absoluto:
   <script src="https://tcg-research.github.io/TCG-HUB-Central/disclaimer.js"></script>
   Opcional: data-target="#seletor" para inserir o aviso no fim de um contêiner específico (a capa do hub usa #sec-home).
   Idioma: ?lang=en|pt na URL (o hub passa isso para as abas); sem parâmetro, vale o idioma escolhido no hub
   (localStorage "hubLang") quando a página é a capa ou está embutida; aberta sozinha, vale o lang do <html>.
   O TEXTO é o aprovado ("Versão Completa"). Não editar a redação aqui sem nova aprovação. */
(function () {
  if (window.__tcgDisclaimer) return; window.__tcgDisclaimer = true;
  var alvo = (document.currentScript && document.currentScript.getAttribute("data-target")) || "";
  var TEXTO = {
    pt: {
      titulo: "Aviso Legal",
      p: [
        "Este painel tem caráter exclusivamente informativo e foi elaborado com o objetivo de consolidar notícias, comunicados públicos, relatórios, projeções, estimativas, modelos e demais informações obtidas de fontes internas e externas consideradas confiáveis.",
        "O conteúdo apresentado constitui mera compilação e organização de informações disponíveis no mercado e não representa, necessariamente, a opinião, análise, recomendação, validação, endosso ou qualquer juízo de valor por parte do analista responsável, da equipe de Research ou da Instituição.",
        "A inclusão de determinado tema, empresa, setor, ativo, documento ou informação neste painel não deve ser interpretada como recomendação de investimento, indicação de compra, venda ou manutenção de ativos, nem como manifestação sobre a relevância, qualidade, precisão ou expectativa de desempenho dos assuntos abordados.",
        "Os usuários devem realizar suas próprias análises e avaliações antes de tomar qualquer decisão com base nas informações aqui disponibilizadas."
      ]
    },
    en: {
      titulo: "Disclaimer",
      p: [
        "This dashboard is for informational purposes only and was prepared for the purpose of consolidating news, public announcements, reports, projections, estimates, models and other information obtained from internal and external sources deemed reliable.",
        "The content presented is a mere compilation and organization of information available in the market and does not necessarily represent the opinion, analysis, recommendation, validation, endorsement or any value judgment on the part of the responsible analyst, the Research team or the Institution.",
        "The inclusion of any given topic, company, sector, asset, document or piece of information in this dashboard shall not be construed as an investment recommendation, as an indication to buy, sell or hold assets, nor as a statement regarding the relevance, quality, accuracy or expected performance of the matters addressed herein.",
        "Users must conduct their own analysis and assessment before making any decision based on the information made available herein."
      ]
    }
  };
  function idioma() {
    try { var u = new URLSearchParams(location.search).get("lang"); if (u === "en" || u === "pt") return u; } catch (e) {}
    var embutida = false; try { embutida = window.top !== window.self; } catch (e) { embutida = true; }
    if (alvo || embutida) { try { var h = localStorage.getItem("hubLang"); if (h === "en" || h === "pt") return h; } catch (e) {} }
    return /^en/i.test(document.documentElement.lang || "") ? "en" : "pt";
  }
  function montar() {
    if (document.getElementById("tcg-disclaimer")) return;
    var L = idioma(), T = TEXTO[L];
    var css = document.createElement("style");
    css.textContent =
      "#tcg-disclaimer{box-sizing:border-box;clear:both;width:100%;max-width:1280px;margin:40px auto 0;padding:16px 24px 28px;" +
      "border-top:1px solid rgba(128,128,128,.4);font:400 11px/1.55 Arial,Helvetica,sans-serif;color:inherit;text-align:left;flex:0 0 100%}" +
      "#tcg-disclaimer h2{margin:0 0 6px;font:700 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:inherit;opacity:.85}" +
      "#tcg-disclaimer p{margin:0 0 6px;opacity:.72;color:inherit;font:inherit}" +
      "#tcg-disclaimer p:last-child{margin-bottom:0}" +
      "@media print{#tcg-disclaimer{break-inside:avoid}}";
    document.head.appendChild(css);
    var f = document.createElement("footer");
    f.id = "tcg-disclaimer"; f.setAttribute("role", "contentinfo"); f.setAttribute("lang", L === "en" ? "en" : "pt-BR");
    var h = document.createElement("h2"); h.textContent = T.titulo; f.appendChild(h);
    for (var i = 0; i < T.p.length; i++) { var p = document.createElement("p"); p.textContent = T.p[i]; f.appendChild(p); }
    var onde = (alvo && document.querySelector(alvo)) || document.body;
    onde.appendChild(f);
  }
  if (document.body) montar(); else document.addEventListener("DOMContentLoaded", montar);
})();
