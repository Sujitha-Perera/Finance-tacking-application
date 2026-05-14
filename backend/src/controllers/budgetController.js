import Budget from "../models/Budget.js";
import Category from "../models/Category.js";
import { Op } from "sequelize";

export const createBudget = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("User ID:", req.user.id);

    const budget = await Budget.create({
      ...req.body,
      UserId: req.user.id,
    });

    res.status(201).json(budget);
  } catch (error) {
    console.error("Create Budget Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getBudgets = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();

    const where = {
      UserId: req.user.id,
    };

    if (search) {
      const numericSearch = Number(search);
      const orConditions = [
        { month: { [Op.like]: `%${search}%` } },
        { "$Category.name$": { [Op.like]: `%${search}%` } },
      ];

      if (!Number.isNaN(numericSearch) && search !== "") {
        orConditions.push({ limit: numericSearch });
      }

      where[Op.or] = [...orConditions];
    }

    const budgets = await Budget.findAll({
      where,
      include: [
        {
          model: Category,
          required: false,
        },
      ],
      order: [["month", "DESC"]],
    });

    res.json({ budgets });
  } catch (error) {
    console.error("Get Budgets Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
export const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    await budget.destroy();
    res.json({ message: "Budget deleted" });
  } catch (error) {
    console.error("Delete Budget Error:", error);
    res.status(500).json({ message: error.message });
  }
};
