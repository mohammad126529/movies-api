import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: process.env.DB_FILE_NAME,
});

export async function initDB() {
  try {
    await sequelize.sync();
    console.log("Datbase is running");
  } catch (err) {
    console.log("Database is not Working correctly");
  }
}

export default sequelize;
