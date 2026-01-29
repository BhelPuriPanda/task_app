import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import * as taskCtrl from "../controllers/task.controller.js";

const router = express.Router();

router.post("/", authMiddleware, taskCtrl.createTask);
router.get("/", authMiddleware, taskCtrl.listTasks);
router.patch("/:id", authMiddleware, taskCtrl.updateTask);
router.delete("/:id", authMiddleware, taskCtrl.deleteTask);

export default router;
