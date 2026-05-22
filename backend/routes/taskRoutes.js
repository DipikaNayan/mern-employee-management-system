import express from "express";

import { assignTask, updateTaskStatus } from "../controllers/taskController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/assign", authMiddleware, assignTask);

router.put("/update-status", authMiddleware, updateTaskStatus);

export default router;
