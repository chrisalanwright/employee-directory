//First npm install express
import express from "express";
import employees from "./db/employees";

const app = express();

//Sends string
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

//Sends array of employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

//Sends random employee from the array
app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const randomEmployee = employees[randomIndex];
  res.json(randomEmployee);
});

//Sends specific employee matching id number
app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((emp) => emp.id === id);
  if (employee) {
    res.json(employee);
  } else {
    res.status(404).json({ message: "Employee not found" });
  }
});

export default app;
