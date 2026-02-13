const { Department, Employee } = require("../models");
const { validationResult } = require("express-validator");

// Create Department

exports.createDepartment = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        message: "Department name already exists",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

// Get Departments
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll();
    res.status(200).json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Department (Blocked if employees exist)
exports.deleteDepartment = async (req, res) => {
  try {
    const employees = await Employee.findOne({
      where: { department_id: req.params.id },
    });

    if (employees) {
      return res.status(400).json({
        message: "Cannot delete department. Employees are assigned.",
      });
    }

    await Department.destroy({ where: { id: req.params.id } });
    res.status(200).json({ message: "Department deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
