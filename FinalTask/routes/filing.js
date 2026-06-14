const express = require("express");

const router = express.Router();

const filingController = require("../controllers/filingController.js");

router.post("/write", filingController.writeFile);

router.get("/display", filingController.Display);

module.exports = router;