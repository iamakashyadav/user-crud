import express from "express";
import { getAll, getById, remove, store, update } from "../controllers/userController.js";

console.log("User Routes");
const router = express.Router();

router.post("/", store);

router.get("/", getAll);

router.get("/:id", getById);

router.put("/:id", update);

router.delete("/:id", remove);

export default router;