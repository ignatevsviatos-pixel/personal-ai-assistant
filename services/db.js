const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "telegram_assistent",
    password: `${process.env.DB_PASS}`,
    port: 5432
});

module.exports = pool;