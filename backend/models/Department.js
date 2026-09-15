const mongoose = require('mongoose');
const dschema= new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    headDoctorID:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor'
    },},
    { timestamps: true });
    module.exports = mongoose.model('Department', dschema);

