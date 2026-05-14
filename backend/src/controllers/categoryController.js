import Category from "../models/Category.js";
import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import { Op } from "sequelize";
import sequelize from "../config/db.js";

export const createCategory = async (req, res) => {
  try {
    const category = await Category.create({
      ...req.body,
      UserId: req.user.id,
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();

    const where = {
      UserId: req.user.id,
    };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { type: { [Op.like]: `%${search}%` } },
      ];
    }

    const categories = await Category.findAll({
      where,
      order: [["name", "ASC"]],
    });

    res.json({ categories });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    await category.update(req.body);

    res.json(category);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    await sequelize.transaction(async (transaction) => {
      await Promise.all([
        Transaction.update(
          { CategoryId: null },
          {
            where: { CategoryId: category.id, UserId: req.user.id },
            transaction,
          },
        ),
        Budget.update(
          { CategoryId: null },
          {
            where: { CategoryId: category.id, UserId: req.user.id },
            transaction,
          },
        ),
      ]);

      await category.destroy({ transaction });
    });

    res.json({
      message: "Category deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
