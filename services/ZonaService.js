export class ZonaService {
  constructor(zonaDao) {
    this.zonaDao = zonaDao;
  }

  async getAllZonas() {
    return await this.zonaDao.getAll();
  }
}
