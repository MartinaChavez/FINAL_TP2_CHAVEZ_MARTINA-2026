import { Router } from "express";
import dronRoutes from "./dronRoutes.js";
import zonaRoutes from "./zonaRoutes.js";

const router = Router();

router.use("/drones", dronRoutes);
router.use("/zonas",  zonaRoutes);

export default router;
