import { Router } from "express";
import { getPropiedades, postBuscarPropiedades } from "./propiedades.controller.js";

const router = Router();

router.get("/", getPropiedades);
router.post("/buscar", postBuscarPropiedades)

export default router;