const Razorpay = require("razorpay");
const crypto = require("crypto");

const Bill = require("../models/Bill");
const Payment = require("../models/Payment");
const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");


// =========================================
// Razorpay Instance
// =========================================

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// =========================================
// Generate Bill
// =========================================

const generateBill = async (req, res) => {
  try {
    const { appointmentId, amount } = req.body;

    if (!appointmentId || !amount) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID and amount are required.",
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero.",
      });
    }

    // Check appointment
    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    // Only completed appointments can be billed
    if (appointment.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Bill can only be generated after appointment completion.",
      });
    }

    // Prevent duplicate bill
    const existingBill = await Bill.findOne({ appointmentId });

    if (existingBill) {
      return res.status(400).json({
        success: false,
        message: "Bill already exists for this appointment.",
      });
    }

    const bill = await Bill.create({
      patientId: appointment.patientId,
      appointmentId,
      amount,
    });

    return res.status(201).json({
      success: true,
      message: "Bill generated successfully.",
      bill,
    });

  } catch (error) {
    console.error("Generate Bill Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
      error: error.message,
    });
  }
};



// =========================================
// Get Bill By ID
// =========================================

const getBillById = async (req, res) => {
  try {

    const { billId } = req.params;

    const bill = await Bill.findById(billId)
      .populate("patientId")
      .populate("appointmentId");

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    return res.status(200).json({
      success: true,
      bill,
    });

  } catch (error) {
    console.error("Get Bill Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
      error: error.message,
    });
  }
};



// =========================================
// Get All Bills of Logged-in Patient
// =========================================

const getPatientBills = async (req, res) => {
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
    })
      .populate("appointmentId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bills.length,
      bills,
    });

  } catch (error) {
    console.error("Patient Bills Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
      error: error.message,
    });
  }
};// =========================================
// Create Razorpay Payment Order
// =========================================

const createPaymentOrder = async (req, res) => {
  try {
    const { billId } = req.body;

    if (!billId) {
      return res.status(400).json({
        success: false,
        message: "Bill ID is required.",
      });
    }

    // Fetch Bill
    const bill = await Bill.findById(billId);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    // Prevent payment for already paid bill
    if (bill.status === "paid") {
      return res.status(400).json({
        success: false,
        message: "This bill has already been paid.",
      });
    }

    // Check if payment already exists
    const existingPayment = await Payment.findOne({
      billId: bill._id,
      status: "success",
    });

    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Payment has already been completed.",
      });
    }

    // Convert amount into paise
    const amountInPaise = Math.round(bill.amount * 100);

    // Create Razorpay Order
    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `bill_${bill._id}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    // Save Razorpay Order ID in Bill
    bill.razorpayOrderId = order.id;
    await bill.save();

    return res.status(201).json({
      success: true,
      message: "Razorpay order created successfully.",
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
      },
      key: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error("Create Payment Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create Razorpay order.",
      error: error.message,
    });
  }
};// =========================================
// Verify Razorpay Payment
// =========================================

const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      billId,
    } = req.body;

    if (
      !billId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing payment details.",
      });
    }

    // Fetch Bill
    const bill = await Bill.findById(billId);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    // Already paid
    if (bill.status === "paid") {
      return res.status(400).json({
        success: false,
        message: "Bill is already paid.",
      });
    }

    // Verify Razorpay Order ID
    if (bill.razorpayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay Order ID.",
      });
    }

    // Duplicate Payment Check
    const existingPayment = await Payment.findOne({
      razorpayPaymentId: razorpay_payment_id,
    });

    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Payment already verified.",
      });
    }

    // Signature Verification
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment signature verification failed.",
      });
    }

    // Save Payment
    const payment = await Payment.create({
      billId: bill._id,
      amount: bill.amount,
      method: "upi",
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: "success",
    });

    // Update Bill
    bill.status = "paid";
    bill.paidAt = new Date();
    await bill.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      payment,
      bill,
    });

  } catch (error) {
    console.error("Verify Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
      error: error.message,
    });
  }
};



// =========================================
// Update Bill Status (Admin)
// =========================================

const updateBillStatus = async (req, res) => {
  try {
    const { billId } = req.params;
    const { status } = req.body;

    if (!["paid", "unpaid"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid bill status.",
      });
    }

    const bill = await Bill.findById(billId);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    bill.status = status;

    if (status === "paid") {
      bill.paidAt = new Date();
    } else {
      bill.paidAt = null;
    }

    await bill.save();

    return res.status(200).json({
      success: true,
      message: "Bill status updated successfully.",
      bill,
    });

  } catch (error) {
    console.error("Update Bill Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
      error: error.message,
    });
  }
};



// =========================================
// Exports
// =========================================

module.exports = {
  generateBill,
  getBillById,
  getPatientBills,
  createPaymentOrder,
  verifyPayment,
  updateBillStatus,
};