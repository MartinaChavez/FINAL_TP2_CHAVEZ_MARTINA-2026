import { Dron } from "../models/Dron.js";
import { distanciaGPS } from "../utils/distanciaGPS.js";

const DISTANCIA_ALERTA = 120; // metros

export class DronService {
  constructor(dronDao, zonaDao) {
    this.dronDao = dronDao;
    this.zonaDao = zonaDao;
  }

  async getAllDrones() {
    return await this.dronDao.getAll();
  }

  // Valida (el modelo lanza Error si los datos son inválidos, sin tocar el DAO),
  // guarda/actualiza el dron y calcula la alerta contra todas las zonas.
  async registrarUbicacion(data) {
    const dron = new Dron(data);

    const existente = await this.dronDao.getById(dron.id);
    await this.dronDao.save(dron);

    const alerta = await this.#buscarAlerta(dron);
    return { creado: !existente, alerta };
  }

  async #buscarAlerta(dron) {
    const zonas = await this.zonaDao.getAll();
    let masCercana = null;

    for (const zona of zonas) {
      const distancia = distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud);
      if (distancia < DISTANCIA_ALERTA && dron.altura < zona.alturaMaxima) {
        if (!masCercana || distancia < masCercana.distanciaGPS) {
          masCercana = {
            idZona: zona.idZona,
            nombre: zona.nombre,
            distanciaGPS: distancia,
            altura: dron.altura,
          };
        }
      }
    }

    if (!masCercana) return null;
    return { ...masCercana, distanciaGPS: Number(masCercana.distanciaGPS.toFixed(2)) };
  }
}
