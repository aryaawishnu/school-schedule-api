const express = require("express");

const app = express();

app.use(express.json());

module.exports = app;

const scheduleRoutes =
require("./routes/scheduleRoutes");

const apiKey =
require("./middleware/apiKey");

app.use(apiKey);

app.use(
 "/api/schedules",
 scheduleRoutes
);