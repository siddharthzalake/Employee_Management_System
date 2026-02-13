const express = require("express");
const router = express.Router();
const controller = require("../controllers/department.controller");
const { body } = require("express-validator");

const validateDepartment = [
  body("name").notEmpty().withMessage("Department name is required"),
];

router.post("/", validateDepartment, controller.createDepartment);
router.get("/", controller.getDepartments);
router.delete("/:id", controller.deleteDepartment);

module.exports = router;
