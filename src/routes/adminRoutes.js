const express = require("express");
const { listUsers } = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware")

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, listUsers);

module.exports = router;
