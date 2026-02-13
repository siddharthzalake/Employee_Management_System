# Employee Management Backend System

##  Overview

This project is a RESTful backend application built using Node.js, Express, MySQL, and Sequelize ORM.

The system is designed to manage Employees, Departments, and Reporting Managers while maintaining proper relational integrity and enforcing real-world business rules.

##  Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- express-validator
- Nodemon

---

## Project Structure

employee-management/
│
├── config/
│   └── database.js
│
├── models/
│   ├── employee.model.js
│   ├── department.model.js
│   └── index.js
│
├── controllers/
│   ├── employee.controller.js
│   └── department.controller.js
│
├── routes/
│   ├── employee.routes.js
│   └── department.routes.js
│
├── middleware/
│   └── logger.js
│
├── .env
├── app.js
└── server.js

The project follows a clean MVC-like architecture separating models, controllers, routes, configuration, and middleware.

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

git clone <your-repository-url>  
cd employee-management  

---

### 2️⃣ Install Dependencies

npm install  

---

### 3️⃣ Create MySQL Database

Open MySQL Workbench and run:

CREATE DATABASE employee_db;

---

### 4️⃣ Configure Environment Variables

Create a `.env` file in the root folder:

DB_HOST=localhost  
DB_USER=root  
DB_PASSWORD=your_mysql_password  
DB_NAME=employee_db  
PORT=5000  

Make sure the password matches your MySQL root password.

---

### 5️⃣ Run the Server

For development:

npm run dev  

Or:

node server.js  

The server will run on:

http://localhost:5000  

---

