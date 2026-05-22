import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  getEmployees,
  getEmployeeById,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/employees", authMiddleware, getEmployees);

router.get("/employee/:id", authMiddleware, getEmployeeById);

export default router;
