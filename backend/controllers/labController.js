const LabReport = require("../models/LabReport");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");

// =====================================
// Request Lab Test
// =====================================
exports.requestLabTest = async (req, res) => {
  try {
    const { patientId, testType } = req.body;

    // Check Patient
    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found.",
      });
    }

    // Get logged-in doctor
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    // Create Lab Report Request
    const report = await LabReport.create({
      patientId,
      doctorId: doctor._id,
      testType,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Lab test requested successfully.",
      data: report,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to request lab test.",
      error: error.message,
    });
  }
};


// =====================================
// Upload Lab Report (PDF)
// =====================================
exports.uploadLabReport = async (req, res) => {
  try {
    const report = await LabReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Lab report not found.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    report.resultUrl = `/uploads/labreports/${req.file.filename}`;
    report.status = "completed";

    await report.save();

    res.status(200).json({
      success: true,
      message: "Lab report uploaded successfully.",
      data: report,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to upload report.",
      error: error.message,
    });
  }
};
// =====================================
// Get Lab Reports By Patient
// =====================================
exports.getLabReportsByPatient = async (req, res) => {
  try {
    const reports = await LabReport.find({
      patientId: req.params.patientId,
    })
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch reports.",
      error: error.message,
    });
  }
};

// =====================================
// Get Pending Lab Tests
// =====================================
exports.getPendingLabTests = async (req, res) => {
  try {
    const reports = await LabReport.find({
      status: "pending",
    })
      .populate({
        path: "patientId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch pending lab tests.",
      error: error.message,
    });
  }
};