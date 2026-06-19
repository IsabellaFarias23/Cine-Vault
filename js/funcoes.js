const TMDB_IMG_BASE   = "https://image.tmdb.org/t/p/";
const TAMANHO_POSTER  = "w342";   
const TAMANHO_MODAL   = "w500";   
const TAMANHO_BACKDROP = "w1280"; 


/**
 * @param {string|null} caminho  
 * @param {string} tamanho      
 * @returns {string|null}
 */
function urlPoster(caminho, tamanho = TAMANHO_POSTER) {
  if (!caminho) return null;
  return `${TMDB_IMG_BASE}${tamanho}${caminho}`;
}

/**
 * @param {string|null} caminho
 * @returns {string|null}
 */
function urlBackdrop(caminho) {
  if (!caminho) return null;
  return `${TMDB_IMG_BASE}${TAMANHO_BACKDROP}${caminho}`;
}

/**
 * @param {number} nota
 * @returns {string}  
 */
function formatarNota(nota) {
  return nota > 0 ? Number(nota).toFixed(1) : "N/A";
}

/**
 * @param {string} data  
 * @returns {string}    
 */
function extrairAno(data) {
  if (!data || data.length < 4) return "—";
  return data.substring(0, 4);
}

/**
 * @param {string} texto
 * @param {number} limite
 * @returns {string}
 */
function truncarTexto(texto, limite = 200) {
  if (!texto || texto.length <= limite) return texto || "";
  return texto.substring(0, limite).trimEnd() + "…";
}

/**
 * @param {MidiaItem[]} items
 * @param {string} tipo  
 * @returns {MidiaItem[]}
 */
function filtrarPorTipo(items, tipo) {
  if (tipo === "todos") return items;
  return items.filter((item) => item.tipo === tipo);
}

/**
 * @param {Object[]} resultados  
 * @returns {MidiaItem[]}
 */
function normalizarResultados(resultados) {
  return resultados
    .filter((r) => r.media_type !== "person")  
    .map((r) => new MidiaItem(r));             
}

/**
 * @param {MidiaItem[]} favoritos
 * @returns {{ total: number, filmes: number, series: number, mediaNotas: string }}
 */
function calcularEstatisticas(favoritos) {
  const stats = favoritos.reduce(
    (acc, item) => {
      acc.total++;
      if (item.tipo === "movie") acc.filmes++;
      if (item.tipo === "tv")    acc.series++;
      if (item.nota > 0) {
        acc.somaNotas += item.nota;
        acc.countNotas++;
      }
      return acc;
    },
    { total: 0, filmes: 0, series: 0, somaNotas: 0, countNotas: 0 }
  );

  return {
    total:      stats.total,
    filmes:     stats.filmes,
    series:     stats.series,
    mediaNotas: stats.countNotas > 0
      ? (stats.somaNotas / stats.countNotas).toFixed(1)
      : "—",
  };
}

/**
 * @param {MidiaItem[]} items
 * @returns {MidiaItem[]}  
 */
function ordenarPorNota(items) {
  return [...items].sort((a, b) => b.nota - a.nota);
}



/**
 * @param {Function} fn
 * @param {number} delay  
 * @returns {Function}
 */
function debounce(fn, delay = 400) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * @param {string} mensagem
 * @param {'success'|'error'|''} tipo
 */
function mostrarToast(mensagem, tipo = "") {
  const toast = document.getElementById("toast");
  toast.textContent = mensagem;
  toast.className = "toast" + (tipo ? ` ${tipo}` : "");
  toast.classList.remove("hidden");

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add("hidden"), 2500);
}
