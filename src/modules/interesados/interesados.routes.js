import { Router } from "express";
import { getInteresados, postCrearInteresado } from "./interesados.controller.js";

const router = Router();

router.get("/", getInteresados);
router.post("/", postCrearInteresado);

export default router;