const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
    {
       name:{
        type: String,
        required: true,
        unique: true
       },
       stock :{
        type: Number,
        required: true,
        default: 0
       },
       threshold:{
        type: Number,
        required: true,
        default: 10

       },
       expiryDate:{
        type: Date,
        required: true
       },
       price:{
        type: Number,
        required: true
       }
    },
    {timestamps: true}
);
module.exports = mongoose.model("Medicine", medicineSchema);