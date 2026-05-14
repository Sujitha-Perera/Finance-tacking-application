import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createBudget,
  getBudgets,
  deleteBudget
} from "../controllers/budgetController.js";

const router = express.Router();

router
  .route("/")
  .post(protect, createBudget)
  .get(protect, getBudgets);
router.delete("/:id", protect, deleteBudget);

export default router;