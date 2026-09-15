const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const MedicalRecord = require("../models/MedicalRecord");
const LabReport = require("../models/LabReport");
const Bill = require("../models/Bill");
const Payment = require("../models/Payment");
const Department = require("../models/Department");


// =======================================================
// Get Complete Patient Medical History
// =======================================================

const getPatientMedicalHistory = async (req, res) => {

    try {

        const { patientId } = req.params;

        const patient = await Patient.findById(patientId)
            .populate("userId", "-password");

        if (!patient) {

            return res.status(404).json({
                success: false,
                message: "Patient not found."
            });

        }

        const medicalRecords = await MedicalRecord.find({
            patientId
        }).sort({
            createdAt: -1
        });

        const labReports = await LabReport.find({
            patientId
        }).sort({
            createdAt: -1
        });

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

        return res.status(200).json({

            success: true,

            patient,

            medicalRecords,

            labReports,

            appointments

        });

    } catch (error) {

        console.error("Medical History Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Doctor Report
// =======================================================

const getDoctorReport = async (req, res) => {

    try {

        const doctors = await Doctor.find()
            .populate("userId", "-password")
            .populate("departmentId");

        const report = await Promise.all(

            doctors.map(async (doctor) => {

                const totalAppointments =
                    await Appointment.countDocuments({
                        doctorId: doctor._id
                    });

                const completedAppointments =
                    await Appointment.countDocuments({
                        doctorId: doctor._id,
                        status: "completed"
                    });

                const pendingAppointments =
                    await Appointment.countDocuments({
                        doctorId: doctor._id,
                        status: "pending"
                    });

                return {

                    doctor,

                    totalAppointments,

                    completedAppointments,

                    pendingAppointments

                };

            })

        );

        return res.status(200).json({

            success: true,

            count: report.length,

            report

        });

    } catch (error) {

        console.error("Doctor Report Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};
// =======================================================
// Department Report
// =======================================================

const getDepartmentReport = async (req, res) => {

    try {

        const departments = await Department.find()
            .populate({
                path: "headDoctorID",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            });

        const report = await Promise.all(

            departments.map(async (department) => {

                const totalDoctors = await Doctor.countDocuments({
                    departmentId: department._id
                });

                const doctorIds = await Doctor.find({
                    departmentId: department._id
                }).select("_id");

                const ids = doctorIds.map(doc => doc._id);

                const totalAppointments =
                    await Appointment.countDocuments({
                        doctorId: { $in: ids }
                    });

                return {

                    department,

                    totalDoctors,

                    totalAppointments

                };

            })

        );

        return res.status(200).json({

            success: true,

            count: report.length,

            report

        });

    } catch (error) {

        console.error("Department Report Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Revenue Report
// =======================================================

const getRevenueReport = async (req, res) => {

    try {

        const paidBills = await Bill.find({
            status: "paid"
        }).sort({
            createdAt: -1
        });

        const totalRevenue = paidBills.reduce(

            (sum, bill) => sum + bill.amount,

            0

        );

        const totalPayments = await Payment.countDocuments({
            status: "success"
        });

        const averageBill =
            paidBills.length > 0
                ? totalRevenue / paidBills.length
                : 0;

        return res.status(200).json({

            success: true,

            revenue: {

                totalRevenue,

                totalBills: paidBills.length,

                totalPayments,

                averageBill

            }

        });

    } catch (error) {

        console.error("Revenue Report Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Appointment Report
// =======================================================

const getAppointmentReport = async (req, res) => {

    try {

        const totalAppointments =
            await Appointment.countDocuments();

        const pendingAppointments =
            await Appointment.countDocuments({
                status: "pending"
            });

        const confirmedAppointments =
            await Appointment.countDocuments({
                status: "confirmed"
            });

        const completedAppointments =
            await Appointment.countDocuments({
                status: "completed"
            });

        const cancelledAppointments =
            await Appointment.countDocuments({
                status: "cancelled"
            });

        return res.status(200).json({

            success: true,

            report: {

                totalAppointments,

                pendingAppointments,

                confirmedAppointments,

                completedAppointments,

                cancelledAppointments

            }

        });

    } catch (error) {

        console.error("Appointment Report Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};
// =======================================================
// Lab Report Statistics
// =======================================================

const getLabReportStatistics = async (req, res) => {

    try {

        const totalReports = await LabReport.countDocuments();

        const pendingReports = await LabReport.countDocuments({
            status: "pending"
        });

        const completedReports = await LabReport.countDocuments({
            status: "completed"
        });

        const report = await LabReport.aggregate([
            {
                $group: {
                    _id: "$testType",
                    totalTests: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    totalTests: -1
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            statistics: {
                totalReports,
                pendingReports,
                completedReports,
                report
            }
        });

    } catch (error) {

        console.error("Lab Report Statistics Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }

};



// =======================================================
// Hospital Dashboard Report
// =======================================================

const getHospitalDashboardReport = async (req, res) => {

    try {

        const [
            totalPatients,
            totalDoctors,
            totalEmployees,
            totalAppointments,
            totalMedicalRecords,
            totalLabReports,
            totalBills,
            totalPayments
        ] = await Promise.all([
            Patient.countDocuments(),
            Doctor.countDocuments(),
            Employee.countDocuments(),
            Appointment.countDocuments(),
            MedicalRecord.countDocuments(),
            LabReport.countDocuments(),
            Bill.countDocuments(),
            Payment.countDocuments({
                status: "success"
            })
        ]);

        const revenue = await Bill.aggregate([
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

        return res.status(200).json({

            success: true,

            dashboard: {

                totalPatients,
                totalDoctors,
                totalEmployees,
                totalAppointments,
                totalMedicalRecords,
                totalLabReports,
                totalBills,
                totalPayments,

                totalRevenue:
                    revenue.length > 0
                        ? revenue[0].totalRevenue
                        : 0

            }

        });

    } catch (error) {

        console.error("Hospital Dashboard Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Module Exports
// =======================================================

module.exports = {

    getPatientMedicalHistory,

    getDoctorReport,

    getDepartmentReport,

    getRevenueReport,

    getAppointmentReport,

    getLabReportStatistics,

    getHospitalDashboardReport

};