const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Employee = require("../models/Employee");
const Appointment = require("../models/Appointment");
const Bill = require("../models/Bill");
const Payment = require("../models/Payment");
const User = require("../models/User");


// =======================================================
// Get Admin Dashboard Statistics
// =======================================================

const getDashboardStats = async (req, res) => {
    try {

        const [
            totalPatients,
            totalDoctors,
            totalEmployees,
            totalAppointments,
            totalBills,
            totalPayments
        ] = await Promise.all([
            Patient.countDocuments(),
            Doctor.countDocuments(),
            Employee.countDocuments(),
            Appointment.countDocuments(),
            Bill.countDocuments(),
            Payment.countDocuments()
        ]);

        const paidBills = await Bill.aggregate([
            {
                $match: {
                    status: "paid"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        const dashboard = {
            totalPatients,
            totalDoctors,
            totalEmployees,
            totalAppointments,
            totalBills,
            totalPayments,
            totalRevenue:
                paidBills.length > 0
                    ? paidBills[0].totalRevenue
                    : 0
        };

        return res.status(200).json({
            success: true,
            dashboard
        });

    } catch (error) {

        console.error("Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }
};


// =======================================================
// Get All Patients
// =======================================================

const getAllPatients = async (req, res) => {

    try {

        const patients = await Patient.find()
            .populate("userId", "-password")
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            count: patients.length,
            patients
        });

    } catch (error) {

        console.error("Get Patients Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }

};


// =======================================================
// Get Patient By ID
// =======================================================

const getPatientById = async (req, res) => {

    try {

        const { patientId } = req.params;

        const patient = await Patient.findById(patientId)
            .populate("userId", "-password");

        if (!patient) {

            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });

        }

        const appointments = await Appointment.find({
            patientId
        })
            .populate({
                path: "doctorId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            })
            .sort({
                date: -1
            });

        const bills = await Bill.find({ patientId }).sort({
            createdAt: -1,
        });

        const billIds = bills.map((bill) => bill._id);

        const patientPayments = await Payment.find({
            billId: { $in: billIds },
        }).populate("billId");

        return res.status(200).json({

            success: true,

            patient,

            appointments,

            bills,

            payments: patientPayments

        });

    } catch (error) {

        console.error("Get Patient Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }

};


// =======================================================
// Delete Patient
// =======================================================

const deletePatient = async (req, res) => {

    try {

        const { patientId } = req.params;

        const patient = await Patient.findById(patientId);

        if (!patient) {

            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });

        }

        await User.findByIdAndDelete(patient.userId);

        await Patient.findByIdAndDelete(patientId);

        return res.status(200).json({
            success: true,
            message: "Patient deleted successfully."
        });

    } catch (error) {

        console.error("Delete Patient Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }

};


// =======================================================
// Get All Doctors
// =======================================================

const getAllDoctors = async (req, res) => {

    try {

        const doctors = await Doctor.find()
            .populate("userId", "-password")
            .populate("departmentId")
            .sort({
                createdAt: -1
            });

        return res.status(200).json({

            success: true,

            count: doctors.length,

            doctors

        });

    } catch (error) {

        console.error("Get Doctors Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};


// =======================================================
// Get Doctor By ID
// =======================================================

const getDoctorById = async (req, res) => {

    try {

        const { doctorId } = req.params;

        const doctor = await Doctor.findById(doctorId)
            .populate("userId", "-password")
            .populate("departmentId");

        if (!doctor) {

            return res.status(404).json({

                success: false,

                message: "Doctor not found."

            });

        }

        const appointments = await Appointment.find({
            doctorId
        })
            .populate({
                path: "patientId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            })
            .sort({
                date: -1
            });

        return res.status(200).json({

            success: true,

            doctor,

            appointments

        });

    } catch (error) {

        console.error("Doctor Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};


// =======================================================
// Get All Employees
// =======================================================

const getAllEmployees = async (req, res) => {

    try {

        const employees = await Employee.find()
            .populate("userId", "-password")
            .populate("departmentId")
            .sort({
                createdAt: -1
            });

        return res.status(200).json({

            success: true,

            count: employees.length,

            employees

        });

    } catch (error) {

        console.error("Employees Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};


// =======================================================
// Get Employee By ID
// =======================================================

const getEmployeeById = async (req, res) => {

    try {

        const { employeeId } = req.params;

        const employee = await Employee.findById(employeeId)
            .populate("userId", "-password")
            .populate("departmentId");

        if (!employee) {

            return res.status(404).json({

                success: false,

                message: "Employee not found."

            });

        }

        return res.status(200).json({

            success: true,

            employee

        });

    } catch (error) {

        console.error("Employee Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};


// =======================================================
// Exports
// =======================================================

module.exports = {
    getDashboardStats,
    getAllPatients,
    getPatientById,
    deletePatient,
    getAllDoctors,
    getDoctorById,
    getAllEmployees,
    getEmployeeById,
};