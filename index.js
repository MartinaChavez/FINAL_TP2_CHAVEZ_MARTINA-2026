import express from "express";
import router from "./routes/router.js";
import notFound from "./middleware/notFound.js";
import { SERVER_PORT } from "./config/config.js";

const app = express();

app.use(express.json());
app.use("/", router);
app.use(notFound);

// JSON malformado en el body
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ guardado: false });
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(SERVER_PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${SERVER_PORT}`);
});
