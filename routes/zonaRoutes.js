import { Router } from "express";
import zonaController from "../containers/zonaContainer.js";

const zonaRoutes = Router();

zonaRoutes.get("/", zonaController.getAllZonas);

export default zonaRoutes;
