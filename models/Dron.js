const ID_REGEX = /^[A-Za-z0-9]{6}$/;
const esNumero = (v) => typeof v === "number" && Number.isFinite(v);

export class Dron {
  constructor({ id, latitud, longitud, altura } = {}) {
    if (typeof id !== "string" || !ID_REGEX.test(id))
      throw new Error("id debe tener 6 caracteres alfanuméricos");
    if (!esNumero(latitud)) throw new Error("latitud debe ser numérica");
    if (!esNumero(longitud)) throw new Error("longitud debe ser numérica");
    if (!esNumero(altura) || altura < 0)
      throw new Error("altura debe ser numérica y mayor o igual a 0");

    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
    this.altura = altura;
    this.fechaActualizacion = new Date().toISOString();
  }
}
