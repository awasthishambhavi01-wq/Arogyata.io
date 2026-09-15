const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    // yahan mongoose.connect() call hoga
     await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    // yahan error handle hoga
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};module.exports = connectDB;