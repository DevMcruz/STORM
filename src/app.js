"use strict";

const express = require("express");
const path = require("node:path");
const pagesRouter = require("./routes/pages.routes");

const app = express();
const publicDirectory = path.resolve(__dirname, "../public");

app.disable("x-powered-by");
app.use("/", pagesRouter);
app.use(express.static(publicDirectory));

module.exports = app;
