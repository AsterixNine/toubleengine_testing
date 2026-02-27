/**
 * TOUBLE ENGINE — Motor de Temas
 * Aplica o tema selecionado no CG ao site inteiro.
 */

(function () {
  function aplicarTema() {
    if (!window.CG) return;

    const tema = window.CG.temas[window.CG.temaAtivo];
    if (!tema) return;

    const root = document.documentElement;
    Object.keys(tema).forEach(key => {
      if (key.startsWith('--')) {
        root.style.setProperty(key, tema[key]);
      }
    });
  }

  // Aplica tema imediatamente
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarTema);
  } else {
    aplicarTema();
  }

  // Expõe função para troca dinâmica
  window.trocarTema = function (nomeTema) {
    if (window.CG && window.CG.temas[nomeTema]) {
      window.CG.temaAtivo = nomeTema;
      aplicarTema();
      localStorage.setItem('touble_tema', nomeTema);
    }
  };

  // Carrega tema salvo
  const temaSalvo = localStorage.getItem('touble_tema');
  if (temaSalvo && window.CG && window.CG.temas[temaSalvo]) {
    window.CG.temaAtivo = temaSalvo;
    aplicarTema();
  }
})();
