import { ZonaDao } from "../daos/ZonaDao.js";
import { ZonaService } from "../services/ZonaService.js";
import { ZonaController } from "../controllers/ZonaController.js";

export const zonaDao = new ZonaDao();
const zonaService    = new ZonaService(zonaDao);
const zonaController = new ZonaController(zonaService);

export default zonaController;
