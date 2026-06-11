const express = require("express");
const userController = require("../controller/userController");

const router = express.Router();

router.get("/user", userController);

module.exports = router;
