"use strict";

const express = require("express");
const path = require("node:path");

const router = express.Router();
const publicDirectory = path.resolve(__dirname, "../../public");

router.get("/", (request, response) => {
  response.sendFile(path.join(publicDirectory, "index.html"));
});

module.exports = router;
