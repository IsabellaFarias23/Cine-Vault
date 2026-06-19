const elCardsGrid      = document.getElementById("cards-grid");
const elResultsHeader  = document.getElementById("results-header");
const elResultsTitle   = document.getElementById("results-title");
const elResultsMeta    = document.getElementById("results-meta");
const elLoadingState   = document.getElementById("loading-state");
const elEmptyState     = document.getElementById("empty-state");
const elFavGrid        = document.getElementById("fav-grid");
const elFavEmpty       = document.getElementById("fav-empty");
const elFavStats       = document.getElementById("fav-stats");
const elFavCount       = document.getElementById("fav-count");
const elModalOverlay   = document.getElementById("modal-overlay");
const elModalContent   = document.getElementById("modal-content");


function mostrarLoading() {
  elCardsGrid.innerHTML     = "";
  elEmptyState.classList.add("hidden");
  elResultsHeader.classList.add("hidden");
  elLoadingState.classList.remove("hidden");
}

function esconderLoading() {
  elLoadingState.classList.add("hidden");
}

function mostrarVazio(mensagem = "Nenhum resultado encontrado.") {
  elEmptyState.querySelector("p").textContent = mensagem;
  elEmptyState.classList.remove("hidden");
}

/**
 * @param {MidiaItem} item
 * @param {ListaFavoritos} listaFavs 
 * @returns {HTMLElement}
 */
function criarCard(item, listaFavs) {
  const card = document.createElement("article");
  card.className = "card";
  card.setAttribute("data-id", item.id);
  card.setAttribute("data-tipo", item.tipo);

  card.addEventListener("click", () => abrirModal(item.id, item.tipo));

  const posterUrl = urlPoster(item.poster);
  if (posterUrl) {
    const img = document.createElement("img");
    img.className = "card-poster";
    img.src = posterUrl;
    img.alt = `Poster de ${item.titulo}`;
    img.loading = "lazy";
    card.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "card-poster-placeholder";
    placeholder.textContent = item.tipo === "tv" ? "📺" : "🎬";
    card.appendChild(placeholder);
  }

  const favBtn = criarBotaoFavorito(item, listaFavs);
  favBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavoritoCard(item, favBtn);
  });
  card.appendChild(favBtn);

  const corpo = document.createElement("div");
  corpo.className = "card-body";

  const badge = document.createElement("p");
  badge.className = "card-type-badge";
  badge.textContent = item.tipoLabel;
  corpo.appendChild(badge);

  const titulo = document.createElement("h3");
  titulo.className = "card-title";
  titulo.textContent = item.titulo;
  corpo.appendChild(titulo);

  const meta = document.createElement("div");
  meta.className = "card-meta";

  const ano = document.createElement("span");
  ano.textContent = item.ano;
  meta.appendChild(ano);

  const nota = document.createElement("span");
  nota.className = "card-rating";
  nota.innerHTML = `★ ${item.notaFormatada}`;
  meta.appendChild(nota);

  corpo.appendChild(meta);
  card.appendChild(corpo);

  return card;
}

/**
 * @param {MidiaItem} item
 * @param {ListaFavoritos} listaFavs
 * @returns {HTMLElement}
 */
function criarBotaoFavorito(item, listaFavs) {
  const btn = document.createElement("button");
  btn.className = "card-fav-btn" + (listaFavs.eFavorito(item.id) ? " favoritado" : "");
  btn.title = listaFavs.eFavorito(item.id) ? "Remover dos favoritos" : "Adicionar aos favoritos";
  btn.setAttribute("aria-label", btn.title);
  btn.textContent = listaFavs.eFavorito(item.id) ? "♥" : "♡";
  return btn;
}

/**
 * @param {MidiaItem[]} items
 * @param {ListaFavoritos} listaFavs
 * @param {{ titulo: string, meta: string }} info 
 */
function renderizarCards(items, listaFavs, info = null) {
  esconderLoading();
  elCardsGrid.innerHTML = "";

  if (items.length === 0) {
    mostrarVazio("Nenhum resultado encontrado. Tente outro termo.");
    return;
  }

  elEmptyState.classList.add("hidden");

  if (info) {
    elResultsTitle.textContent = info.titulo;
    elResultsMeta.textContent  = info.meta;
    elResultsHeader.classList.remove("hidden");
  }

  items.forEach((item) => {
    const card = criarCard(item, listaFavs);
    elCardsGrid.appendChild(card);
  });
}

/**
 * @param {number} id
 * @param {string} tipo 
 */
async function abrirModal(id, tipo) {
  elModalContent.innerHTML = `
    <div style="padding:4rem; text-align:center; color:var(--text-muted);">
      <div class="spinner" style="margin:0 auto 1rem;"></div>
      <p>Carregando detalhes...</p>
    </div>`;
  elModalOverlay.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  try {
    const dados  = await buscarDetalhes(id, tipo);
    const item   = new MidiaItem(dados);
    renderizarModal(item);
  } catch (erro) {
    elModalContent.innerHTML = `<div style="padding:2rem;color:var(--text-muted);">Erro ao carregar detalhes.</div>`;
    console.error(erro);
  }
}

/**
 * @param {MidiaItem} item
 */
function renderizarModal(item) {
  const favs     = window._listaFavs;
  const eFav     = favs.eFavorito(item.id);
  const backdropUrl = urlBackdrop(item.backdrop);
  const posterUrl   = urlPoster(item.poster, TAMANHO_MODAL);

  elModalContent.innerHTML = `
    ${backdropUrl
      ? `<img class="modal-backdrop" src="${backdropUrl}" alt="Backdrop de ${item.titulo}" />`
      : `<div class="modal-backdrop-placeholder">${item.tipo === "tv" ? "📺" : "🎬"}</div>`
    }
    <div class="modal-body">
      <div class="modal-header">
        ${posterUrl
          ? `<img class="modal-poster" src="${posterUrl}" alt="Poster de ${item.titulo}" />`
          : `<div class="modal-poster-placeholder">🎬</div>`
        }
        <div class="modal-info">
          <p class="modal-type">${item.tipoLabel}</p>
          <h2 class="modal-title">${item.titulo}</h2>
          <div class="modal-chips">
            <span class="chip gold">★ ${item.notaFormatada}</span>
            <span class="chip">${item.ano}</span>
            ${item.generosLabel !== "—" ? `<span class="chip">${item.generosLabel}</span>` : ""}
          </div>
        </div>
      </div>
      <p class="modal-overview">${item.sinopse || "Sem descrição disponível."}</p>
      <button
        class="modal-fav-btn ${eFav ? "favoritado" : ""}"
        id="modal-fav-btn"
        onclick="toggleFavoritoModal(${item.id}, '${item.tipo}')"
      >
        ${eFav ? "♥ Remover dos favoritos" : "♡ Adicionar aos favoritos"}
      </button>
    </div>`;
}

/**
 * @param {Event|null} evento 
 */
function fecharModal(evento) {
  if (evento && evento.target !== elModalOverlay) return;
  elModalOverlay.classList.add("hidden");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModal(null);
});


/**
 * @param {MidiaItem} item
 * @param {HTMLElement} btn  
 */
function toggleFavoritoCard(item, btn) {
  const favs   = window._listaFavs;
  const acao   = favs.toggle(item);

  if (acao === "adicionado") {
    btn.classList.add("favoritado");
    btn.textContent = "♥";
    mostrarToast(`"${item.titulo}" adicionado aos favoritos ♥`, "success");
  } else {
    btn.classList.remove("favoritado");
    btn.textContent = "♡";
    mostrarToast(`"${item.titulo}" removido dos favoritos`);
  }

  atualizarContadorFavoritos();

  if (document.getElementById("section-favoritos").classList.contains("active")) {
    renderizarFavoritos();
  }
}

/**
 * @param {number} id
 * @param {string} tipo
 */
async function toggleFavoritoModal(id, tipo) {
  const favs = window._listaFavs;

  if (favs.eFavorito(id)) {
    favs.remover(id);
    const btn = document.getElementById("modal-fav-btn");
    if (btn) { btn.classList.remove("favoritado"); btn.textContent = "♡ Adicionar aos favoritos"; }
    mostrarToast("Removido dos favoritos");
  } else {
    try {
      const dados = await buscarDetalhes(id, tipo);
      const item  = new MidiaItem(dados);
      favs.adicionar(item);
      const btn = document.getElementById("modal-fav-btn");
      if (btn) { btn.classList.add("favoritado"); btn.textContent = "♥ Remover dos favoritos"; }
      mostrarToast(`"${item.titulo}" adicionado ♥`, "success");
    } catch (e) {
      mostrarToast("Erro ao salvar favorito", "error");
    }
  }

  atualizarContadorFavoritos();

  sincronizarBotoesGrid(id);

  if (document.getElementById("section-favoritos").classList.contains("active")) {
    renderizarFavoritos();
  }
}

/**
 * @param {number} id
 */
function sincronizarBotoesGrid(id) {
  const favs  = window._listaFavs;
  const eFav  = favs.eFavorito(id);
  const cards = document.querySelectorAll(`[data-id="${id}"] .card-fav-btn`);
  cards.forEach((btn) => {
    btn.textContent = eFav ? "♥" : "♡";
    btn.classList.toggle("favoritado", eFav);
  });
}

let filtroFavAtivo = "todos";

/**
 */
function renderizarFavoritos() {
  const favs  = window._listaFavs;
  const items = favs.filtrarPorTipo(filtroFavAtivo);

  elFavGrid.innerHTML = "";

  if (favs.quantidade === 0) {
    elFavEmpty.classList.remove("hidden");
    elFavGrid.classList.add("hidden");
  } else {
    elFavEmpty.classList.add("hidden");
    elFavGrid.classList.remove("hidden");

    items.forEach((item) => {
      const card = criarCard(item, favs);
      elFavGrid.appendChild(card);
    });
  }

  renderizarEstatisticas(favs.todos);
}

/**
 * @param {MidiaItem[]} items
 */
function renderizarEstatisticas(items) {
  const stats = calcularEstatisticas(items);

  elFavStats.innerHTML = `
    <div class="stat-item">
      <span class="stat-value">${stats.total}</span>
      <span class="stat-label">Total</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">${stats.filmes}</span>
      <span class="stat-label">Filmes</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">${stats.series}</span>
      <span class="stat-label">Séries</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">${stats.mediaNotas}</span>
      <span class="stat-label">Média</span>
    </div>`;
}

/**
 * @param {'todos'|'movie'|'tv'} tipo
 */
function filtrarFavoritos(tipo) {
  filtroFavAtivo = tipo;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === tipo);
  });

  renderizarFavoritos();
}

function atualizarContadorFavoritos() {
  elFavCount.textContent = window._listaFavs.quantidade;
}

/**
 * @param {'home'|'favoritos'} sectionId
 */
function navegarPara(sectionId) {
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
  document.getElementById(`section-${sectionId}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });

  if (sectionId === "favoritos") renderizarFavoritos();
}
