export class ZonaController {
  constructor(zonaService) {
    this.zonaService = zonaService;
  }

  getAllZonas = async (_req, res) => {
    try {
      const zonas = await this.zonaService.getAllZonas();
      res.status(200).json(zonas);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}
