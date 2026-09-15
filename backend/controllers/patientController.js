const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const MedicalRecord = require("../models/MedicalRecord");
const LabReport = require("../models/LabReport");
const Bill = require("../models/Bill");

// =====================================
// Create Patient Profile
// =====================================
exports.createPatientProfile = async (req, res) => {
  try {
    const { dob, gender, bloodGroup, address } = req.body;

    const existingProfile = await Patient.findOne({
      userId: req.user.id,
    });

    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Patient profile already exists.",
      });
    }

    const patient = await Patient.create({
      userId: req.user.id,
      dob,
      gender,
      bloodGroup,
      address,
    });

    res.status(201).json({
      success: true,
      message: "Patient profile created successfully.",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Patient Profile
// =====================================
exports.getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      userId: req.user.id,
    }).populate("userId", "-password");

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Update Patient Profile
// =====================================
exports.updatePatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { userId: req.user.id },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate("userId", "-password");

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Patient Appointments
// =====================================
exports.getPatientAppointments = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      userId: req.user.id,
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    const appointments = await Appointment.find({
      patientId: patient._id,
    })
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Patient Medical Records
// =====================================
exports.getPatientMedicalRecords = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      userId: req.user.id,
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    const records = await MedicalRecord.find({
      patientId: patient._id,
    }).populate({
      path: "doctorId",
      populate: {
        path: "userId",
        select: "name email",
      },
    });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Patient Lab Reports
// =====================================
exports.getPatientLabReports = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      userId: req.user.id,
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    const reports = await LabReport.find({
      patientId: patient._id,
    }).populate({
      path: "doctorId",
      populate: {
        path: "userId",
        select: "name email",
      },
    });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Patient Bills
// =====================================
exports.getPatientBills = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      userId: req.user.id,
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    const bills = await Bill.find({
      patientId: patient._id,
    }).populate("appointmentId");

    res.status(200).json({
      success: true,
      count: bills.length,
      data: bills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};