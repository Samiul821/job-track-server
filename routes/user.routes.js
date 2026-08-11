const express = require("express");

const { registerUser } = require("../controlloers/user.controlloer");

const router = express.Router();

router.post("/", registerUser);

module.exports = router;
