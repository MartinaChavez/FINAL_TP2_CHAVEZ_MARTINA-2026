import { Router } from "express";
import dronController from "../containers/dronContainer.js";

const dronRoutes = Router();

dronRoutes.post("/", dronController.registrarUbicacion);
dronRoutes.get("/",  dronController.getAllDrones);

export default dronRoutes;
