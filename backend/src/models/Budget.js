import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

import User from "./User.js";
import Category from "./Category.js";

const Budget = sequelize.define(
  "Budget",
  {
    limit: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    spent: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    },
    month: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    timestamps: true
  }
);

User.hasMany(Budget);
Budget.belongsTo(User);

Category.hasMany(Budget);
Budget.belongsTo(Category);

export default Budget;