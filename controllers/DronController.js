export class DronController {
  constructor(dronService) {
    this.dronService = dronService;
  }

  getAllDrones = async (_req, res) => {
    try {
      const drones = await this.dronService.getAllDrones();
      res.status(200).json(drones);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  registrarUbicacion = async (req, res) => {
    try {
      const { creado, alerta } = await this.dronService.registrarUbicacion(req.body ?? {});
      res.status(creado ? 201 : 200).json({ guardado: true, alerta });
    } catch {
      // Cualquier validación fallida: no se modifica nada.
      res.status(400).json({ guardado: false });
    }
  };
}
