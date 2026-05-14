import Transaction from "../models/Transaction.js";
import Category from "../models/Category.js";
import { Op } from "sequelize";

export const createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create({
      ...req.body,
      UserId: req.user.id,
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();
    const type = (req.query.type || "").trim();

    const where = {
      UserId: req.user.id,
    };

    if (type) {
      where.type = type;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { note: { [Op.like]: `%${search}%` } },
        { "$Category.name$": { [Op.like]: `%${search}%` } },
      ];
    }

    const transactions = await Transaction.findAll({
      where,
      include: [Category],
      order: [["date", "DESC"]],
    });

    res.json({ transactions, totalPages: 1 });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    await transaction.update(req.body);

    res.json(transaction);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    await transaction.destroy();

    res.json({
      message: "Transaction deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
