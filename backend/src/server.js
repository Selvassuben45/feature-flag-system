// require("dotenv").config();

// const app = require("./app");

// const PORT = process.env.PORT || 5000;

// /*
// |--------------------------------------------------------------------------
// | Start Express Server
// |--------------------------------------------------------------------------
// */

// app.listen(PORT, () => {
//   console.log("========================================");
//   console.log(`🚀 Server is running on http://localhost:${PORT}`);
//   console.log("========================================");
// });

require("dotenv").config();

const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

/*
|--------------------------------------------------------------------------
| Start Server
|--------------------------------------------------------------------------
*/

async function startServer() {
  try {
    // Test the database connection
    await pool.query("SELECT 1");
      console.log("========================================");
    console.log("MySQL Connected Successfully");
    console.log("========================================");

    // Start Express server only after DB connection succeeds
    app.listen(PORT, () => {
      console.log("========================================");
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log("========================================");
    });

  } catch (error) {
    console.error("========================================");
    console.error("Failed to connect to MySQL");
    console.error(error.message);
    console.error("========================================");

    process.exit(1); // Stop the application
  }
}

startServer();