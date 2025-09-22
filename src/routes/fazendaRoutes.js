import express from "express";
import { createItem, getAllItens, getItemById } from "../controllers/fazendaController.js";

const router = express.Router();

router.get("/", getAllItens);
router.get("/:id", getItemById);
router.post("/", createItem);


export default router;