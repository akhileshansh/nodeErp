require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/db");

const PORT = process.env.PORT || 5000;

// Load all models and relationships
require("./models");

async function startServer() {
    try {

        // Check database connection
        await sequelize.authenticate();

        console.log("MySQL connected successfully");

        // Create tables if they don't exist
        await sequelize.sync();

        console.log("Database tables synced successfully");

        // Start server
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {

        console.error("Database connection failed:");
        console.error(error.message);

        process.exit(1);
    }
}

startServer();