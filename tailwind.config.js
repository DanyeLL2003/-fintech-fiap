/* Configuração do Tailwind: aqui ficam as cores do projeto (mesmas do layout em PDF) */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        side: "#163d36",      /* verde escuro do menu lateral */
        brand: "#167a62",     /* verde principal (botões e barras) */
        brandlight: "#8fe0c0",/* verde claro do logo */
        mint: "#e3eee9",      /* verde bem claro (fundos suaves) */
        ink: "#17302b",       /* cor do texto */
        muted: "#6b7f7a",     /* texto secundário (cinza esverdeado) */
        page: "#f4f4f4",      /* fundo da página */
        line: "#e2e8e6",      /* bordas */
        leaf: "#3fa588",      /* barra de Transporte */
        gold: "#c9a45c",      /* barra de Lazer */
        slate2: "#7f9aab"     /* barra de Outros */
      }
    }
  }
};
