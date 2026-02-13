const sequelize = require("../config/database");
const Employee = require("./employee.model");
const Department = require("./department.model");

sequelize.sync({ alter: true });

module.exports = {
  sequelize,
  Employee,
  Department,
};
