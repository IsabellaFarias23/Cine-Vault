<div align="center">
# 🎬 CineVault

**Catálogo online de filmes e séries**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
</div>

Aplicação web para descoberta e organização de filmes e séries, desenvolvida com HTML, CSS e JavaScript puro. Permite que o usuário busque títulos em tempo real através de uma API externa, visualize detalhes completos (sinopse, nota, gêneros, ano) e monte sua própria lista de favoritos, persistida no navegador.
Tema visual: cinematográfico, com paleta escura e detalhes dourados.
API utilizada: The Movie Database (TMDB)

✨ Funcionalidades

Exploração

    Tela inicial com filmes e séries em alta no momento
    Busca em tempo real por título, com debounce para evitar requisições excessivas
    Filtro de resultados por tipo: Todos, Filmes ou Séries
    Modal de detalhes com sinopse, nota, ano, gêneros e imagem de capa

Favoritos

    Adição e remoção de favoritos com um clique, direto no card ou no modal
    Lista de favoritos persistida no localStorage (mantida após fechar o navegador)
    Filtros por tipo dentro da própria lista de favoritos
    Estatísticas automáticas: total de itens, filmes, séries e nota média

Interface

    Layout responsivo (desktop e mobile)
    Feedback visual por meio de toasts de notificação
    Estados de carregamento, vazio e erro tratados em todas as buscas

🛠️ Tecnologias
Camada	Tecnologia
Estrutura	HTML5 semântico
Estilização	CSS3 (Flexbox e Grid)
Lógica	JavaScript puro (ES6+)
Dados externos	TMDB API (consumo via fetch)
Persistência	localStorage
📁 Estrutura do Projeto

projeto-final/
├── index.html
├── /css/
│   └── style.css           # Estilização geral, tema escuro e responsividade
├── /js/
│   ├── classes.js          # Classes MidiaItem e ListaFavoritos (POO)
│   ├── funcoes.js          # Funções puras, map/filter/reduce, formatação
│   ├── api.js               # Requisições fetch para a TMDB API
│   ├── dom.js               # Criação e manipulação dinâmica de elementos
│   └── main.js               # Inicialização da aplicação e eventos principais
└── /assets/
    └── ícones e imagens estáticas (se houver)

🚀 Como rodar o projeto
Pré-requisitos

    Navegador moderno (Chrome, Firefox, Edge)
    Uma chave de API gratuita do TMDB

1. Clone o repositório

git clone https://github.com/IsabellaFarias23/cinevault.git
cd cinevault/projeto-final

2. Obtenha uma chave da API TMDB

    Crie uma conta gratuita em themoviedb.org
    Acesse Configurações → API e gere um API Read Access Token (v4 auth)

3. Configure a chave no projeto

Abra o arquivo js/api.js e substitua o valor de token pela sua chave:

const TMDB_CONFIG = {
  token: "SEU_TOKEN_AQUI",
  base: "https://api.themoviedb.org/3",
  lingua: "pt-BR",
};

4. Inicie o projeto

Como é um projeto front-end puro, não há instalação de dependências. Basta abrir o arquivo index.html diretamente no navegador, ou servir a pasta com uma extensão como Live Server (VS Code) para evitar restrições de CORS em alguns navegadores.

# Exemplo com Live Server (VS Code)
# clique com o botão direito em index.html → "Open with Live Server"
