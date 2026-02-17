const mongoose = require("mongoose");
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    position: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    joiningDate: {
        type: Date,
        default: Date.now
    },
    dateOfBirth: {
        type: Date,
    },
    
    empaddress: {
        type: String,
        required: true
    }

})

module.exports = mongoose.model("Employee", employeeSchema);