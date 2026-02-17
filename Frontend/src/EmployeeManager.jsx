import React, { useState } from "react";
import "./EmployeeManager.css";

function EmployeeManager() {
    const [employees, setEmployees] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [position, setPosition] = useState("");
    const [salary, setSalary] = useState("");

    const handleAddEmployee = (e) => {
        e.preventDefault();

        if (name === "" || email === "" || position === "" || salary === "") {
            alert("Please fill all details before saving!");
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: name,
            email: email,
            position: position,
            salary: salary
        };


        setEmployees([...employees, newEmployee]);


        alert("Employee Added Successfully!");


        setName("");
        setEmail("");
        setPosition("");
        setSalary("");
    };

    return (
        <div className="container">

            <div className="header">
                <h1>Employee Managment</h1>
                <p>Add, view, and manage your team members in one place.</p>
            </div>

            <div className="form-card">
                <h2>Add New Employee</h2>

                <form onSubmit={handleAddEmployee}>
                    <div className="form-grid">
                        <input type="text" placeholder="Full Name" value={name}
                            onChange={(e) => setName(e.target.value)} />

                        <input type="email" placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} />

                        <input type="text" placeholder="Position"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)} />

                        <input type="number" placeholder="Salary"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)} />
                    </div>

                    <button type="submit">Add Employee</button>
                </form>
            </div>

            <div className="team-section">
                <h2>Team Members ({employees.length})</h2>

                {employees.map((emp) => (
                    <div key={emp.id} className="employee-card">
                        <h3>{emp.name}</h3>
                        <p>Email: {emp.email}</p>
                        <p>Position: {emp.position}</p>
                        <p>Salary: ₹ {emp.salary}</p>
                    </div>
                ))}
            </div>

        </div>

    );
}

export default EmployeeManager;
