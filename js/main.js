window._listaFavs = new ListaFavoritos();

document.addEventListener("DOMContentLoaded", async () => {
  atualizarContadorFavoritos();

  await carregarPopulares();

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => navegarPara(btn.dataset.section));
  });

  const inputBusca = document.getElementById("search-input");
  const buscaDebounced = debounce(() => {
    const query = inputBusca.value.trim();
    if (query.length >= 2) executarBusca(query);
  }, 500);

  inputBusca.addEventListener("input", buscaDebounced);
});
/**
 */
async function carregarPopulares() {
  mostrarLoading();

  try {
    const dadosBrutos = await buscarPopulares();

    const items = normalizarResultados(dadosBrutos);

    renderizarCards(items, window._listaFavs, {
      titulo: "Em Alta Agora",
      meta:   `${items.length} títulos populares`,
    });
  } catch (erro) {
    esconderLoading();
    mostrarVazio("Não foi possível carregar os destaques. Verifique sua conexão.");
    console.error("Erro ao carregar populares:", erro);
  }
}

/**
 * @param {Event|null} evento  
 */
function handleSearch(evento) {
  if (evento) evento.preventDefault();

  const query = document.getElementById("search-input").value.trim();

  if (!query) {
    carregarPopulares();
    return;
  }

  executarBusca(query);
}

/**
 * @param {string} query  
 */
async function executarBusca(query) {
  const tipo = document.getElementById("type-filter").value;

  mostrarLoading();

  try {
    const dados = await buscarMidia(query, tipo);
    const items = normalizarResultados(dados.results);

    const tipoLabel = { multi: "Todos", movie: "Filmes", tv: "Séries" }[tipo];

    renderizarCards(items, window._listaFavs, {
      titulo: `Resultados para "${query}"`,
      meta:   `${dados.total_results} ${tipoLabel} encontrados`,
    });
  } catch (erro) {
    esconderLoading();
    mostrarVazio("Erro ao buscar. Verifique sua conexão e tente novamente.");
    console.error("Erro na busca:", erro);
  }
}
