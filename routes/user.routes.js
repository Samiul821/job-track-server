const express = require("express");
const { registerUser } = require("../controlloers/user.controlloer");

const router = express.Router();

router.post("/register", registerUser);

module.exports = router;