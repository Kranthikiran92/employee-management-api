
const express = require("express");

const app = express();

app.use(express.json());

const employees = [
    {
        id: 1,
        name: "Kiran",
        department: "IT",
        email: "kiran@example.com"
    },
    {
        id: 2,
        name: "Rahul",
        department: "HR",
        email: "rahul@example.com"
    }
];

// Get all employees
app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});

// Get employee by ID
app.get("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

// Add employee
app.post("/employees", (req, res) => {
    const { name, department, email } = req.body;

    if (!name || !department || !email) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const employee = {
        id: employees.length + 1,
        name,
        department,
        email
    };

    employees.push(employee);

    res.status(201).json(employee);
});

// Export app for testing
module.exports = app;

// Start server
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}
