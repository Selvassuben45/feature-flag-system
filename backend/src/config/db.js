// Import mysql2 promise version.
// Promise support allows us to use async/await instead of callbacks.
const mysql = require("mysql2/promise");
// Load environment variables from .env file.
require("dotenv").config();
// Create a connection pool.
// The pool manages multiple reusable database connections.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  // Optional but recommended
  namedPlaceholders: true,
});

// Export the pool.
// Any repository can import and use this pool.
module.exports = pool;
