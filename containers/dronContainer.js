import { DronDao } from "../daos/DronDao.js";
import { zonaDao } from "./zonaContainer.js";
import { DronService } from "../services/DronService.js";
import { DronController } from "../controllers/DronController.js";

const dronDao        = new DronDao();
const dronService    = new DronService(dronDao, zonaDao);
const dronController = new DronController(dronService);

export default dronController;
