import { Router } from "express";
import { Post, Get, GetById, Put, Delete } from "../controllers/taskController.js";

const router = Router();

router.post("/tasks", Post)
router.get("/tasks", Get)
router.get("/tasks/:id", GetById)
router.put("/tasks/:id", Put)
router.delete("/tasks/:id", Delete)

export default router