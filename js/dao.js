// Réplica en JS de ArticuloDAO / ArticuloDAOMemoria de HypeFlip.
// Contrato (equivale a la interface Java): lanza error si no se implementa.
class ArticuloDAO {
  añadir(a) { throw new Error('no implementado'); }
  buscarPorSKU(sku) { throw new Error('no implementado'); }
  listarTodos() { throw new Error('no implementado'); }
  actualizar(a) { throw new Error('no implementado'); }
  eliminar(sku) { throw new Error('no implementado'); }
}
// Implementación en memoria: la lista es privada y se devuelve una copia (como new ArrayList<>(...)).
class ArticuloDAOMemoria extends ArticuloDAO {
  #articulos = [];
  añadir(a) { this.#articulos.push(a); }
  buscarPorSKU(sku) {
    return this.#articulos.find(x => x.sku.toLowerCase() === sku.toLowerCase()) ?? null;
  }
  listarTodos() { return [...this.#articulos]; }
  actualizar(a) {
    const i = this.#articulos.findIndex(x => x.sku.toLowerCase() === a.sku.toLowerCase());
    if (i < 0) return false;
    this.#articulos[i] = a; return true;
  }
  eliminar(sku) {
    const i = this.#articulos.findIndex(x => x.sku.toLowerCase() === sku.toLowerCase());
    if (i < 0) return false;
    this.#articulos.splice(i, 1); return true;
  }
}
// Segunda implementación: mismo contrato, otro almacén. Demuestra para qué sirve la interfaz.
class ArticuloDAOLocalStorage extends ArticuloDAO {
  constructor(clave = 'hypeflip-lab-articulos') { super(); this.clave = clave; }
  #leer() { return JSON.parse(localStorage.getItem(this.clave) ?? '[]'); }
  #guardar(l) { localStorage.setItem(this.clave, JSON.stringify(l)); }
  añadir(a) { const l = this.#leer(); l.push(a); this.#guardar(l); }
  buscarPorSKU(sku) { return this.#leer().find(x => x.sku.toLowerCase() === sku.toLowerCase()) ?? null; }
  listarTodos() { return this.#leer(); }
  actualizar(a) {
    const l = this.#leer(), i = l.findIndex(x => x.sku.toLowerCase() === a.sku.toLowerCase());
    if (i < 0) return false; l[i] = a; this.#guardar(l); return true;
  }
  eliminar(sku) {
    const l = this.#leer(), i = l.findIndex(x => x.sku.toLowerCase() === sku.toLowerCase());
    if (i < 0) return false; l.splice(i, 1); this.#guardar(l); return true;
  }
}
