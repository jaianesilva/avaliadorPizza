# 🍕 Simulador de Avaliação de Pizza

Aplicação React para avaliar pizzas com base em 5 critérios (massa, molho, queijo, ingredientes e visual), gerando uma nota final de 0 a 100 com classificação visual. As pizzas exibidas são carregadas de uma **API web gratuita**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![License](https://img.shields.io/badge/licença-MIT-green)

---

## 📋 Funcionalidades

- Galeria de pizzas carregada dinamicamente de uma API pública (TheMealDB)
- Avaliação por estrelas (1 a 5) em 5 critérios: **Massa, Molho, Queijo, Ingredientes e Visual**
- Cálculo automático de nota final (0–100) com selo de classificação (ex.: 🏆 Obra-prima!, 🌟 Excelente, etc.)
- Campo de comentário opcional sobre a avaliação
- Histórico de todas as avaliações feitas na sessão, com nota média
- Interface 100% responsiva, com identidade visual própria (tons de massa, molho e queijo)

---

## 🌐 API utilizada

O projeto consome a **[TheMealDB](https://www.themealdb.com/api.php)**, uma API REST pública e gratuita (não requer chave de API para o nível de uso gratuito/teste) que fornece dados de receitas, incluindo pratos de pizza.

| Endpoint usado | Finalidade |
|---|---|
| `GET /search.php?s=pizza` | Busca receitas de pizza para exibir na galeria inicial |
| `GET /lookup.php?i={id}` | Busca detalhes de uma receita específica |
| `GET /random.php` | Busca uma pizza aleatória (utilitário disponível no serviço) |

> A aplicação também complementa a lista com pizzas brasileiras (dados estáticos locais) para enriquecer a experiência, já que a API original tem poucos resultados para "pizza".

Toda a comunicação com a API é feita através do arquivo [`src/services/pizzaApi.js`](./src/services/pizzaApi.js), usando a biblioteca **axios**.

---

## 🛠️ Bibliotecas instaladas

Este projeto foi criado com **Create React App** e usa as seguintes dependências (ver `package.json`):

| Biblioteca | Uso no projeto |
|---|---|
| `react` / `react-dom` | Biblioteca principal e renderização da aplicação |
| `react-scripts` | Scripts de build/start/test do Create React App |
| `axios` | Requisições HTTP para a API de pizzas (TheMealDB) |
| `lucide-react` | Ícones (disponível para uso futuro na interface) |
| `web-vitals` | Métricas de performance (gerado pelo CRA) |

> Não há bibliotecas de UI externas (Bootstrap, Material UI, etc.) — toda a estilização é feita com CSS-in-JS (inline styles) e CSS puro, para manter o projeto leve e sem dependências extras.

---

## 📁 Estrutura do projeto

```
pizza-avaliador/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── HomeScreen.js       # Tela inicial / galeria de pizzas
│   │   ├── ReviewScreen.js     # Tela de avaliação (critérios + estrelas)
│   │   ├── ResultScreen.js     # Tela de resultado (nota final)
│   │   ├── HistoryScreen.js    # Histórico de avaliações
│   │   ├── PizzaCard.js        # Card de pizza na galeria
│   │   ├── StarRating.js       # Componente de estrelas reutilizável
│   │   └── ScoreGauge.js       # Medidor circular de nota (SVG)
│   ├── hooks/
│   │   └── usePizza.js         # Hook com toda a lógica de estado da aplicação
│   ├── services/
│   │   └── pizzaApi.js         # Funções de consumo da API (axios)
│   ├── App.js                  # Componente raiz / roteamento entre telas
│   ├── index.js                # Ponto de entrada da aplicação
│   └── index.css               # Estilos globais e variáveis de cor
├── package.json
└── README.md
```

---

## ▶️ Como executar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- npm (instalado junto com o Node.js)

### Passo a passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/SEU-USUARIO/pizza-avaliador.git
   cd pizza-avaliador
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie a aplicação em modo de desenvolvimento**
   ```bash
   npm start
   ```
   A aplicação abrirá automaticamente em http://localhost:3000.

4. **(Opcional) Gere a build de produção**
   ```bash
   npm run build
   ```
   Os arquivos otimizados serão gerados na pasta `build/`.

---

## 🎮 Como usar a aplicação

1. Na tela inicial, escolha uma pizza do cardápio carregado da API.
2. Avalie cada um dos 5 critérios usando as estrelas (1 a 5).
3. Opcionalmente, escreva um comentário sobre a pizza.
4. Clique em **"Ver resultado da avaliação"** para visualizar sua nota final.
5. Acesse o **Histórico** para ver todas as avaliações feitas na sessão atual.

> ⚠️ O histórico é armazenado apenas em memória (estado do React) durante a sessão do navegador — ao recarregar a página, ele será reiniciado.

---

## 👨‍💻 Sobre o desenvolvimento

Projeto desenvolvido em **React JS** (sem frameworks de UI externos), seguindo os requisitos:

- ✅ Aplicação construída com React
- ✅ Consumo de API web gratuita (TheMealDB)
- ✅ Código organizado em componentes, hooks e serviços
- ✅ `node_modules` excluído do versionamento via `.gitignore`
- ✅ Documentação completa neste README

---

## 📄 Licença

Este projeto está sob a licença MIT — sinta-se livre para usar e modificar.
