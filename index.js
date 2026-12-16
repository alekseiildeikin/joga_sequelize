require("dotenv").config();

const loadModels = require("./models");
const Application = require("./app");
const sequelize = require("./config/database");

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connected to the database.");

        const db = await loadModels();

        const application = new Application(db);
        const app = application.getApp();

        app.listen(3026, () => {
            console.log("Server running on http://localhost:3026");
        });

    } catch (error) {
        console.error("Unable to start application:", error);
    }
};

startServer();