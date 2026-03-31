const express = require("express");
const protect = require("../middelwarw/authmiddleware");
const { register, home, login,getusershow } = require("../Controller/AuthController");

const router = express.Router();

router.post("/register",register);
router.get("/getusershow",getusershow)

router.post("/login", login);




router.get("/home", protect, home);

module.exports = router;
