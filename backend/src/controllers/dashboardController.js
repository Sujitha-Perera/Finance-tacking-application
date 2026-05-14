import Transaction from "../models/Transaction.js";
import { literal } from "sequelize";

export const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const incomeData = await Transaction.findAll({
      where: { UserId: userId, type: "income" },
      raw: true,
      attributes: [[literal("SUM(amount)"), "total"]]
    });

    const expenseData = await Transaction.findAll({
      where: { UserId: userId, type: "expense" },
      raw: true,
      attributes: [[literal("SUM(amount)"), "total"]]
    });

    const totalIncome = parseFloat(incomeData[0]?.total || 0);
    const totalExpenses = parseFloat(expenseData[0]?.total || 0);

    res.json({
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: error.message });
  }
};