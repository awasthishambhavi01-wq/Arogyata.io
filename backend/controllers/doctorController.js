const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");

// =====================================
// Create Doctor Profile
// =====================================
exports.createDoctorProfile = async (req, res) => {
  try {
    const { departmentId, specialization, availability } = req.body;

    const existingDoctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "Doctor profile already exists.",
      });
    }

    const doctor = await Doctor.create({
      userId: req.user.id,
      departmentId,
      specialization,
      availability,
    });

    res.status(201).json({
      success: true,
      message: "Doctor profile created successfully.",
      data: doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get All Doctors
// =====================================
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("userId", "name email phone")
      .populate("departmentId");

    res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Doctor Profile
// =====================================
exports.getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    })
      .populate("userId", "-password")
      .populate("departmentId");

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Update Doctor Availability
// =====================================
exports.updateDoctorAvailability = async (req, res) => {
  try {
    const { availability } = req.body;

    const doctor = await Doctor.findOneAndUpdate(
      { userId: req.user.id },
      { availability },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Availability updated successfully.",
      data: doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Doctor Appointments
// =====================================
exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    const appointments = await Appointment.find({
      doctorId: doctor._id,
    })
      .populate({
        path: "patientId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .sort({ date: 1 });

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
// Get Doctor Patients
// =====================================
exports.getDoctorPatients = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    const appointments = await Appointment.find({
      doctorId: doctor._id,
    }).select("patientId");

    const patientIds = [
      ...new Set(appointments.map((appointment) => appointment.patientId.toString())),
    ];

    const patients = await Patient.find({
      _id: { $in: patientIds },
    }).populate("userId", "name email phone");

    res.status(200).json({
      success: true,
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};