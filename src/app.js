const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const classRoutes =
    require("./routes/class.routes");
    const sectionRoutes =
    require("./routes/section.routes");

require("dotenv").config();

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors());

// JSON body
app.use(express.json());

// Form data
app.use(express.urlencoded({
    extended: true
}));

// Request logging
app.use(morgan("dev"));

// Test API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "School ERP API is running"
    });
});
app.use(
    "/api/v1/classes",
    classRoutes
);
app.use(
    "/api/v1/sections",
    sectionRoutes
);
module.exports = app;