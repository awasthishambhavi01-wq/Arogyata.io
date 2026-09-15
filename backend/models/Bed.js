const mongoose = require("mongoose");

const bedSchema = new mongoose.Schema(
  {
    wardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ward",
      required: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      default: null,
    },
    bedNumber: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["occupied", "vacant"],
      default: "vacant",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bed", bedSchema);