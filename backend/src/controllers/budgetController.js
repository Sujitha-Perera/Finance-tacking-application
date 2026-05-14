import Budget from "../models/Budget.js";
import Category from "../models/Category.js";
import Transaction from "../models/Transaction.js";
import { Op } from "sequelize";

const getMonthRange = (month) => {
  const start = `${month}-01`;
  const [year, monthIndex] = month.split("-").map(Number);
  const nextMonthDate = new Date(Date.UTC(year, monthIndex, 1));
  const nextMonth = nextMonthDate.toISOString().slice(0, 10);
  return { start, nextMonth };
};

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

    if (!budgets.length) {
      return res.json({ budgets: [] });
    }

    const budgetsWithSpent = await Promise.all(
      budgets.map(async (budget) => {
        const range = getMonthRange(budget.month);
        const where = {
          UserId: req.user.id,
          type: budget.Category?.type || "expense",
          date: {
            [Op.gte]: range.start,
            [Op.lt]: range.nextMonth,
          },
        };

        if (budget.CategoryId) {
          where.CategoryId = budget.CategoryId;
        }

        const spentTotal = await Transaction.sum("amount", { where });

        return {
          ...budget.toJSON(),
          spent: Number(spentTotal || 0),
        };
      }),
    );

    res.json({ budgets: budgetsWithSpent });
  } catch (error) {
    console.error("Get Budgets Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateBudget = async (req, res) => {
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

    await budget.update(req.body);
    const updatedBudget = await Budget.findByPk(budget.id, {
      include: [{ model: Category, required: false }],
    });

    res.json(updatedBudget);
  } catch (error) {
    console.error("Update Budget Error:", error);
    res.status(500).json({ message: error.message });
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
