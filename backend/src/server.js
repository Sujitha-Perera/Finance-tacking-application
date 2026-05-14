import dotenv from "dotenv";
dotenv.config();

import sequelize from "./config/db.js";

import app from "./app.js";

import "./models/User.js";
import "./models/Category.js";
import "./models/Transaction.js";
import "./models/Budget.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("MySQL Connected");

    await sequelize.sync({ alter: true });

    console.log("Database Synced");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
  
};

startServer();