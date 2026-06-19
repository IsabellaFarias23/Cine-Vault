<div align="center">

# 🎬 CineVault
**Catálogo on-line de filmes e séries**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TMDB](https://img.shields.io/badge/TMDB%20API-01D277?style=for-the-badge&logo=themoviedatabase&logoColor=white)

</div>

---

Aplicação web para descoberta e organização de filmes e séries, desenvolvida com **HTML**, **CSS** e **JavaScript puro**. Permite que o usuário busque títulos em tempo real através da **TMDB API**, visualize detalhes completos de cada título e monte sua própria lista de favoritos, persistida no navegador.<br>
**API utilizada:** [The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api)

---

## ✨ Funcionalidades

### Exploração
- Tela inicial com filmes e séries em alta no momento
- Busca em tempo real por título, com debounce para evitar requisições excessivas
- Filtro de resultados por tipo: Todos, Filmes ou Séries
- Modal de detalhes com sinopse, nota, ano, gêneros e imagem de capa

### Favoritos
- Adição e remoção de favoritos com um clique, direto no card ou no modal
- Lista de favoritos persistida no `localStorage` (mantida após fechar o navegador)
- Filtros por tipo dentro da própria lista de favoritos
- Estatísticas automáticas: total de itens, filmes, séries e nota média

### Interface
- Layout responsivo (desktop e mobile)
- Feedback visual por meio de toasts de notificação
- Estados de carregamento, vazio e erro tratados em todas as buscas

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Estrutura | HTML5 semântico |
| Estilização | CSS3 (Flexbox e Grid) |
| Lógica | JavaScript puro (ES6+) |
| Dados externos | TMDB API (consumo via `fetch`) |
| Persistência | `localStorage` |

---

## 📁 Estrutura do Projeto

```
projeto-final/
├── index.html
├── css/
│   └── style.css           # Estilização geral, tema escuro e responsividade
├── js/
│   ├── classes.js          # Classes MidiaItem e ListaFavoritos (POO)
│   ├── funcoes.js          # Funções puras, map/filter/reduce, formatação
│   ├── api.js               # Requisições fetch para a TMDB API
│   ├── dom.js               # Criação e manipulação dinâmica de elementos
│   └── main.js               # Inicialização da aplicação e eventos principais
└── assets/
    └── ícones e imagens estáticas
```

---

## 🌐 API Externa

O projeto consome a **TMDB API** (The Movie Database) para buscar filmes, séries e seus detalhes.

| Endpoint | Uso |
|---|---|
| `/search/multi` | Busca por filmes e séries simultaneamente |
| `/search/movie` e `/search/tv` | Busca filtrada por tipo |
| `/movie/{id}` e `/tv/{id}` | Detalhes completos de um título |
| `/movie/popular` e `/tv/popular` | Títulos em alta na tela inicial |

A autenticação é feita via **Bearer Token** (API Read Access Token v4), enviado no header `Authorization` de cada requisição.

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- Uma chave de API gratuita do [TMDB](https://www.themoviedb.org/signup)

### 1. Clone o repositório

```bash
git clone https://github.com/IsabellaFarias23/cinevault.git
cd cinevault/projeto-final
```

### 2. Obtenha uma chave da API TMDB

Crie uma conta gratuita em [themoviedb.org](https://www.themoviedb.org/signup), acesse **Configurações → API** e gere um **API Read Access Token (v4 auth)**.

### 3. Configure a chave no projeto

Abra o arquivo `js/api.js` e substitua o valor de `token` pela sua chave:

```js
const TMDB_CONFIG = {
  token: "SEU_TOKEN_AQUI",
  base: "https://api.themoviedb.org/3",
  lingua: "pt-BR",
};
```

### 4. Inicie o projeto

Por ser um projeto front-end puro, não há instalação de dependências. Basta abrir o arquivo `index.html` diretamente no navegador, ou servir a pasta com uma extensão como **Live Server** (VS Code) para evitar restrições de CORS em alguns navegadores.

```bash
# Exemplo com Live Server (VS Code)
# clique com o botão direito em index.html → "Open with Live Server"
```

---
