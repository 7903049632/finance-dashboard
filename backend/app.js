const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const routes = require("./routes");
const errorHandler = require("./middlewares/error.middleware");
const swaggerDocs = require("./docs/swagger");

const app = express(); // ✅ FIRST create app

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ✅ Swagger AFTER app is created
swaggerDocs(app);

app.use("/api", routes);

app.use(errorHandler);

module.exports = app;