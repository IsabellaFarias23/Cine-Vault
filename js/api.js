const TMDB_CONFIG = {
  token: "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YTY4NDVmYzhkZTkzZTk2NjUwZmU1ZTcwNzMxZTM0ZSIsIm5iZiI6MTc3ODUyOTU0NC41NjMsInN1YiI6IjZhMDIzNTA4ZTA5ZTJmOGFiODM2MGQ4MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.nz54wp2_O9RPDyjXnGu1cJdPq9chUiJgZTlPtTzIBQc",
  base: "https://api.themoviedb.org/3",
  lingua: "pt-BR",
};

/**
 * @param {string} endpoint 
 * @param {Object} params 
 * @returns {Promise<Object>}
 */
async function fetchTMDB(endpoint, params = {}) {
  const queryParams = new URLSearchParams({
    language: TMDB_CONFIG.lingua,
    ...params,
  });

  const url = `${TMDB_CONFIG.base}${endpoint}?${queryParams}`;

  const resposta = await fetch(url, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${TMDB_CONFIG.token}`,
    },
  });

  if (!resposta.ok) {
    throw new Error(`Erro na API (${resposta.status}): ${resposta.statusText}`);
  }

  return resposta.json();
}

/**
 * @param {string} query   
 * @param {string} tipo    
 * @param {number} pagina  
 * @returns {Promise<{ results: Object[], total_results: number }>}
 */
async function buscarMidia(query, tipo = "multi", pagina = 1) {
  const endpoint = `/search/${tipo}`;
  const dados = await fetchTMDB(endpoint, { query, page: pagina });

  if (tipo !== "multi") {
    dados.results = dados.results.map((item) => ({
      ...item,
      media_type: tipo,
    }));
  }

  return dados;
}

/**
 * @param {number} id    
 * @param {string} tipo  
 * @returns {Promise<Object>}
 */
async function buscarDetalhes(id, tipo) {
  const endpoint = `/${tipo}/${id}`;
  const dados = await fetchTMDB(endpoint);
  dados._tipo = tipo;
  return dados;
}

/**
 * @returns {Promise<Object[]>}
 */
async function buscarPopulares() {
  const [filmes, series] = await Promise.all([
    fetchTMDB("/movie/popular"),
    fetchTMDB("/tv/popular"),
  ]);

  const filmesComTipo = filmes.results.slice(0, 10).map((f) => ({
    ...f, media_type: "movie",
  }));
  const seriesComTipo = series.results.slice(0, 10).map((s) => ({
    ...s, media_type: "tv",
  }));

  const intercalado = [];
  const max = Math.max(filmesComTipo.length, seriesComTipo.length);
  for (let i = 0; i < max; i++) {
    if (filmesComTipo[i]) intercalado.push(filmesComTipo[i]);
    if (seriesComTipo[i]) intercalado.push(seriesComTipo[i]);
  }

  return intercalado;
}
