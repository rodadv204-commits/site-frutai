# 🌐 Frutai Web Portal

**FrutaiWeb** é a vitrine oficial e o portal do administrador do projeto Frutai. Ele foi construído em **React (Vite)** com foco em uma experiência Sênior, minimalista e altamente responsiva, permitindo acesso universal via nuvem sem depender das lojas oficiais da Apple ou Google.

## 🌟 Funcionalidades Principais

*   **Design Executive Clean**: Tons terrosos escuros com UI limpa (Glassmorphism), criando um ambiente visualmente agradável e de alta conversão.
*   **Multilinguagem Nativa**: O portal consome o banco de dados Trilingue da IA (Português 🇧🇷, Inglês 🇺🇸 e Espanhol 🇪🇸). Ao clicar na bandeira no cabeçalho, todo o contexto do aplicativo muda instantaneamente.
*   **Acesso Universal**: Permite que os usuários consultem a tabela nutricional, visualizem as receitas sugeridas pela IA e conheçam os padrões de maturação pelo próprio navegador (celular ou PC).

## 🚀 Como Rodar o Portal Web Localmente

1. Abra o terminal na pasta `FrutaiWeb`.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento rápido (Vite):
   ```bash
   npm run dev
   ```
4. **Para gerar a Build Final (Para o seu Servidor/Hostgator):**
   ```bash
   npm run build
   ```
   *Isso criará uma pasta `dist/` com todos os arquivos estáticos prontos para serem upados no Cpanel da sua hospedagem.*

## 🔗 Integração com o Backend (Knowledge Base)

O FrutaiWeb foi configurado para importar o `comprehensive_fruit_base.json`, gerado pelos pipelines de Machine Learning em Python, servindo como a "fonte da verdade" global para as exibições na web. As chamadas são interceptadas pelo `LanguageContext.jsx` para formatar a resposta na linguagem escolhida do usuário.
