export class DronDao {
  #drones = new Map(); // persistencia en memoria RAM: id -> dron

  async getById(id) {
    return this.#drones.get(id) ?? null;
  }

  // Alta o actualización: si el id ya existe, reemplaza posición, altura y fecha.
  async save(dron) {
    this.#drones.set(dron.id, dron);
    return dron;
  }

  async getAll() {
    return [...this.#drones.values()];
  }
}
