const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const Employee = require("./module/Employee");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/payrollDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/employees", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching employees",
            error: error.message
        });
    }
});



app.post ("/employees", async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({
            message:"Employee Added Successfully",
            data: employee
        });
    }
    catch (error) {
        res.status(400).json({
            message: "Error adding Employee",
            error: error.message
        });
    }
})



app.listen(5000, () => {
    console.log("server running on port 5000")
});