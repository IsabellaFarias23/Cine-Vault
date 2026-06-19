/**
*/
class MidiaItem {
  /**
   * @param {Object} dadosBrutos 
   */
  constructor(dadosBrutos) {
    this.id = dadosBrutos.id;

    this.tipo = dadosBrutos.media_type || dadosBrutos._tipo || "movie";

    this.titulo = dadosBrutos.title || dadosBrutos.name || "Sem título";

    this.dataLancamento = dadosBrutos.release_date || dadosBrutos.first_air_date || "";

    this.nota = dadosBrutos.vote_average || 0;

    this.sinopse = dadosBrutos.overview || "Sem descrição disponível.";

    this.poster    = dadosBrutos.poster_path    || null;
    this.backdrop  = dadosBrutos.backdrop_path  || null;

    this.generos = dadosBrutos.genres || [];
  }

  get ano() {
    return this.dataLancamento ? this.dataLancamento.substring(0, 4) : "—";
  }

  get notaFormatada() {
    return this.nota > 0 ? this.nota.toFixed(1) : "N/A";
  }

  get tipoLabel() {
    return this.tipo === "tv" ? "Série" : "Filme";
  }

  get generosLabel() {
    return this.generos.length > 0
      ? this.generos.map((g) => g.name).join(", ")
      : "—";
  }

 
  toJSON() {
    return {
      id:             this.id,
      _tipo:          this.tipo,      
      title:          this.titulo,     
      name:           this.titulo,
      release_date:   this.dataLancamento,
      first_air_date: this.dataLancamento,
      vote_average:   this.nota,
      overview:       this.sinopse,
      poster_path:    this.poster,
      backdrop_path:  this.backdrop,
      genres:         this.generos,
    };
  }
}

class ListaFavoritos {
  constructor() {
    this.CHAVE_STORAGE = "cinevault_favoritos";

    this._items = this._carregar();
  }

  _carregar() {
    try {
      const raw = localStorage.getItem(this.CHAVE_STORAGE);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      // Reconstrói objetos MidiaItem a partir do JSON salvo
      return parsed.map((d) => new MidiaItem(d));
    } catch (e) {
      console.warn("Erro ao carregar favoritos:", e);
      return [];
    }
  }

  _salvar() {
    const json = this._items.map((item) => item.toJSON());
    localStorage.setItem(this.CHAVE_STORAGE, JSON.stringify(json));
  }

  get todos() {
    return [...this._items];
  }

  get quantidade() {
    return this._items.length;
  }

  /**
   * @param {number} id
   * @returns {boolean}
   */
  eFavorito(id) {
    return this._items.some((item) => item.id === id);
  }

  /**
   * @param {MidiaItem} midiaItem
   * @returns {boolean} 
   */
  adicionar(midiaItem) {
    if (this.eFavorito(midiaItem.id)) return false;
    this._items.push(midiaItem);
    this._salvar();
    return true;
  }

  /**
   * @param {number} id
   * @returns {boolean} 
   */
  remover(id) {
    const antes = this._items.length;
    this._items = this._items.filter((item) => item.id !== id);
    if (this._items.length < antes) {
      this._salvar();
      return true;
    }
    return false;
  }

  /**
   * @param {MidiaItem} midiaItem
   * @returns {'adicionado'|'removido'}
   */
  toggle(midiaItem) {
    if (this.eFavorito(midiaItem.id)) {
      this.remover(midiaItem.id);
      return "removido";
    } else {
      this.adicionar(midiaItem);
      return "adicionado";
    }
  }

  /**
   * @param {string} tipo
   * @returns {MidiaItem[]}
   */
  filtrarPorTipo(tipo) {
    if (tipo === "todos") return this.todos;
    return this._items.filter((item) => item.tipo === tipo);
  }
}
