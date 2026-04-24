import { Router } from "express";
import {
  atualizarNoticia,
  buscarNoticia,
  criarNoticia,
  deletarNoticia,
  listarNoticias,
} from "../controllers/noticiasController";

const router = Router();

router.get("/", listarNoticias);
router.get("/:id", buscarNoticia);
router.post("/", criarNoticia);
router.put("/:id", atualizarNoticia);
router.delete("/:id", deletarNoticia);

export default router;
