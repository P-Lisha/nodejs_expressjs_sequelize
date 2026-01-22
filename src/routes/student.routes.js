const express = require("express");
const studentController = require("../controllers/students.controller");

const router = express.Router();

router.get("/", studentController.getAll);
router.get("/:id", studentController.getById);
router.post("/", studentController.create);
router.put("/:id", studentController.update);
router.delete("/:id", studentController.delete);

module.exports = router;
