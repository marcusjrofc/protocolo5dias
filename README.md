# 🍃 Protocolo 5 Dias — Landing Page

Landing page responsiva (**mobile-first**) desenvolvida para apresentação e pedidos diretos via WhatsApp da linha de bebidas saudáveis prontas em **Aracaju (SE)**: **Protocolo 5 Dias**, **Kit Equilíbrio** e **Hype Drink**.

## 📋 Sobre o Projeto

O objetivo da página é apresentar os produtos de forma clara, leve e acessível tanto no celular quanto no desktop, direcionando o cliente rapidamente para o atendimento personalizado no WhatsApp sem etapas intermediárias.

### Linha de Produtos Apresentada
- **Protocolo 5 Dias:** Kit com 5 garrafas de 500ml prontas para consumo ao longo da semana.
- **Kit Equilíbrio:** Kit de bebidas naturais de 500ml voltadas para frescor e rotina diária.
- **Hype Drink:** Bebida funcional pronta para beber em copo de 500ml (zero açúcar, baixas calorias, sem glúten e sem sódio).

---

## ✨ Funcionalidades

- **Design Mobile-First:** Layout projetado primeiro para telas menores e adaptado progressivamente para tablets e desktops com CSS Grid e Flexbox.
- **Menu Responsivo Interativo:** Barra de navegação que se transforma em menu hambúrguer em telas menores que `860px`, alternando o ícone entre barras e `X` e fechando automaticamente ao selecionar uma seção.
- **Conversão Direta para WhatsApp:** Botões de chamada para ação (CTAs) com mensagens pré-preenchidas específicas para cada produto ou dúvida.
- **FAQ Interativo Nativo:** Perguntas frequentes construídas com `<details>` e `<summary>` e indicador visual animado puramente via CSS.
- **Identidade Visual Leve:** Favicon em SVG inline, tipografia do Google Fonts e ícones via Font Awesome.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**
- **CSS3 Puro** (Variáveis CSS em `:root`, Grid, Flexbox, Media Queries e pseudo-elementos)
- **JavaScript (Vanilla)** para manipulação do DOM no menu mobile
- **Google Fonts** (*Plus Jakarta Sans* e *Outfit*)
- **Font Awesome 6**

---

## 📁 Estrutura de Pastas

```text
protocolo-5-dias/
├── index.html          # Estrutura principal da landing page
├── style.css           # Estilos globais, componentes e responsividade
├── script.js           # Lógica de abertura/fechamento do menu mobile
├── README.md           # Documentação do projeto
└── imgs/               # Imagens dos produtos e composição principal
    ├── tresbebidas.png
    ├── kit-protocolo.png
    ├── kit-equilibrio.png
    └── hype-drink.png