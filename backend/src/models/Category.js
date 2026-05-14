import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Category = sequelize.define(
  "Category",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    type: {
      type: DataTypes.ENUM("income", "expense"),
      allowNull: false
    }
  },
  {
    timestamps: true
  }
);

User.hasMany(Category);
Category.belongsTo(User);

export default Category;