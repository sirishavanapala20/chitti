
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});

pool.query("SELECT current_database()")
  .then((result) => {
    console.log(
      "Connected Database:",
      result.rows[0].current_database
    );
  })
  .catch((error) => {
    console.log("Database Error:", error.message);
  });