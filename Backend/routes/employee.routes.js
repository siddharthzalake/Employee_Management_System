const express = require("express");
const { body, validationResult } = require("express-validator");
const router = express.Router();
const controller = require("../controllers/employee.controller");

// input Validation middleware
const validateEmployee = [
  body("first_name").notEmpty().withMessage("First name is required"),
  body("last_name").notEmpty().withMessage("Last name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("department_id").isInt().withMessage("Department ID must be a number"),
];

router.post("/", validateEmployee, controller.createEmployee);
router.put("/:id", validateEmployee, controller.updateEmployee);

router.get("/", controller.getEmployees);
router.get("/:id", controller.getEmployeeById);
router.delete("/:id", controller.deleteEmployee);

module.exports = router;