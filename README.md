# 📚 My Storybook Gallery

Este projeto é um catálogo interativo de componentes de interface (UI) desenvolvidos com **React** e **Vite**, utilizando o **Storybook** para documentação e desenvolvimento isolado.

## 🎯 Objetivo

O objetivo deste repositório é aplicar os conceitos de **Component-Driven Development (CDD)**, criando componentes independentes, testando seus diferentes estados visuais e automatizando o deploy da documentação.

## 🛠️ Tecnologias

- [React](https://reactjs.org/) - Biblioteca para interfaces
- [Vite](https://vitejs.dev/) - Build tool ultra-rápida
- [Storybook](https://storybook.js.org/) - Ferramenta para documentação de componentes
- [GitHub Actions](https://github.com/features/actions) - Automação de Workflows (CI/CD)

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto na sua máquina:

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/bernardooduarte/meu-projeto-storybook.git
   ```

2. **Entre na pasta:**

   ```bash
   cd meu-projeto-storybook
   ```

3. **Instale as dependências:**

   ```bash
   npm install
   ```

4. **Inicie o Storybook:**
   ```bash
   npm run storybook
   ```

O painel será aberto automaticamente em `http://localhost:6006`.

## 🤖 Automação (CI/CD)

Este repositório possui um **GitHub Action** configurado. Toda vez que um `git push` é realizado na branch `main`, o Storybook é compilado e publicado automaticamente no **GitHub Pages**.

---

Desenvolvido por [Bernardo Duarte](https://github.com/bernardooduarte) durante o aprendizado de Storybook.
