const Medicine = require("../models/Medicine");
const Prescription = require("../models/Prescription");
const PrescriptionMedicine = require("../models/PrescriptionMedicine");
const Appointment = require("../models/Appointment");

// =====================================
// Add Medicine
// =====================================
exports.addMedicine = async (req, res) => {
  try {
    const { name, stock, threshold, expiryDate, price } = req.body;

    const existingMedicine = await Medicine.findOne({ name });

    if (existingMedicine) {
      return res.status(400).json({
        success: false,
        message: "Medicine already exists.",
      });
    }

    const medicine = await Medicine.create({
      name,
      stock,
      threshold,
      expiryDate,
      price,
    });

    res.status(201).json({
      success: true,
      message: "Medicine added successfully.",
      data: medicine,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to add medicine.",
      error: error.message,
    });
  }
};

// =====================================
// Get All Medicines
// =====================================
exports.getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: medicines.length,
      data: medicines,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicines.",
      error: error.message,
    });
  }
};

// =====================================
// Update Medicine Stock
// =====================================
exports.updateMedicineStock = async (req, res) => {
  try {
    const { stock } = req.body;

    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found.",
      });
    }

    medicine.stock = stock;
    await medicine.save();

    res.status(200).json({
      success: true,
      message: "Medicine stock updated successfully.",
      data: medicine,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to update stock.",
      error: error.message,
    });
  }
};

// =====================================
// Get Low Stock Medicines
// =====================================
exports.getLowStockMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find();

    const lowStock = medicines.filter(
      (medicine) => medicine.stock <= medicine.threshold
    );

    res.status(200).json({
      success: true,
      count: lowStock.length,
      data: lowStock,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch low stock medicines.",
      error: error.message,
    });
  }
};

// =====================================
// Create Prescription
// =====================================
exports.createPrescription = async (req, res) => {
  try {
    const { appointmentId, notes, medicines } = req.body;

    /*
        medicines = [
            { medicineId, quantity, dose, frequency }
        ]
    */

    if (!medicines || medicines.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one medicine is required.",
      });
    }

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    const existingPrescription = await Prescription.findOne({
      appointmentId,
    });

    if (existingPrescription) {
      return res.status(400).json({
        success: false,
        message: "Prescription already exists for this appointment.",
      });
    }

    // ============================
    // PHASE 1 — Validate everything first, save nothing yet
    // ============================
    const validatedMedicines = [];

    for (const item of medicines) {
      const medicine = await Medicine.findById(item.medicineId);

      if (!medicine) {
        return res.status(404).json({
          success: false,
          message: `Medicine not found: ${item.medicineId}`,
        });
      }

      if (medicine.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${medicine.name} is out of stock.`,
        });
      }

      validatedMedicines.push({ medicine, item });
    }

    // ============================
    // PHASE 2 — All validations passed, now actually save
    // ============================
    const prescription = await Prescription.create({
      appointmentId,
      notes,
    });

    for (const { medicine, item } of validatedMedicines) {
      await PrescriptionMedicine.create({
        prescriptionId: prescription._id,
        medicineId: item.medicineId,
        quantity: item.quantity,
        dose: item.dose,
        frequency: item.frequency,
      });

      medicine.stock -= item.quantity;
      await medicine.save();
    }

    res.status(201).json({
      success: true,
      message: "Prescription created successfully.",
      data: prescription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to create prescription.",
      error: error.message,
    });
  }
};

// =====================================
// Get Prescription By ID
// =====================================
exports.getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(
      req.params.id
    ).populate({
      path: "appointmentId",
      populate: [
        {
          path: "patientId",
          populate: {
            path: "userId",
            select: "name email phone",
          },
        },
        {
          path: "doctorId",
          populate: {
            path: "userId",
            select: "name email phone",
          },
        },
      ],
    });

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: "Prescription not found.",
      });
    }

    const medicines = await PrescriptionMedicine.find({
      prescriptionId: prescription._id,
    }).populate("medicineId");

    res.status(200).json({
      success: true,
      data: {
        prescription,
        medicines,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch prescription.",
      error: error.message,
    });
  }
};