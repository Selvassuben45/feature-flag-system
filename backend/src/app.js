const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const featureRoutes = require("./routes/featureRoutes");
const errorHandler = require("./middlewares/errorHandler");
const app = express();

/*
|--------------------------------------------------------------------------
| Global Middlewares
|--------------------------------------------------------------------------
| These middlewares run before every request.
*/
// Parse incoming JSON request bodies
app.use(express.json());

// Enable Cross-Origin Resource Sharing
const allowedOrigins = [
  "https://feature-flag-systems.netlify.app",
  "http://localhost:3000",
];
const corsOptions = {
  origin: function (origin, callback) {

    // Allow requests like Postman, server-to-server requests
    if (!origin) {
      return callback(null, true);
    }
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(
      new Error("Not allowed by CORS")
    );
  },
  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],
  credentials: true,
};
// Enable CORS FIRST
app.use(cors(corsOptions));
// Add basic security-related HTTP headers
app.use(helmet({crossOriginResourcePolicy:false,}));
// Log every incoming HTTP request in the terminal
app.use(morgan("dev"));
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Authentication Routes
app.use("/api/auth", authRoutes);
// Organization Routes
app.use("/api/organizations", organizationRoutes);
app.use("/api/features", featureRoutes);
/*
|--------------------------------------------------------------------------
| Health Check Route
|--------------------------------------------------------------------------
| Used to verify that the server is running.
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Feature Flag Management System API is running successfully.",
  });
});

/*
|--------------------------------------------------------------------------
| Global Error Handler
|--------------------------------------------------------------------------
*/

app.use(errorHandler);

module.exports = app;
