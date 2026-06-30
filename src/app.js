import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import propiedadesRoutes from "./modules/propiedades/propiedades.routes.js";
import interesadosRoutes from "./modules/interesados/interesados.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "API inmobiliaria demo funcionando",
    });
});

app.use("/api/propiedades", propiedadesRoutes);
app.use("/api/interesados", interesadosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});