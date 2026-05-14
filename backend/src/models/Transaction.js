import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

import User from "./User.js";
import Category from "./Category.js";

const Transaction = sequelize.define(
  "Transaction",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },

    amount: {
      type: DataTypes.FLOAT,
      allowNull: false
    },

    type: {
      type: DataTypes.ENUM("income", "expense"),
      allowNull: false
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    note: {
      type: DataTypes.TEXT
    }
  },
  {
    timestamps: true
  }
);

User.hasMany(Transaction);
Transaction.belongsTo(User);

Category.hasMany(Transaction);
Transaction.belongsTo(Category);

export default Transaction;