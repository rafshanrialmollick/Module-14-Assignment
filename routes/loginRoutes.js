const express = require("express");
const userCookieController = require("../controller/userCookieController");
const router = express.Router();

router.get("/login", userCookieController.cookieSet);

module.exports = router;
