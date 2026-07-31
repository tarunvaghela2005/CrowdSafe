const express = require("express");

const router = express.Router();

const {
    analyzeReport
} = require("../controllers/aiController");

const upload = require("../middleware/upload");

router.post(
    "/analyze",
    upload.single("image"),
    analyzeReport
);

module.exports = router;