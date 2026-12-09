# Fintech - Resumo mensal

Tela do projeto **Fintech** (controle de gastos), feita para a atividade de HTML, CSS e Tailwind CSS.

## Como abrir
Dê dois cliques em `index.html`. Não precisa de internet nem de servidor.

## Estrutura
- `index.html`: a tela (HTML)
- `css/style.css`: o CSS usado pela página (gerado pelo Tailwind CSS)
- `src/input.css` e `tailwind.config.js`: configuração do Tailwind (cores do projeto)

## Tecnologias
- HTML5
- Tailwind CSS (layout, cores e responsividade para celular)
- Sem JavaScript

## Como gerar o CSS de novo (opcional)
Com o Node.js instalado:

```
npm install -D tailwindcss@3.4.17
npx tailwindcss -i src/input.css -o css/style.css --minify
```
