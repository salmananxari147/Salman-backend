const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async (req, res, next) => {
  if (isConnected) return next();

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    isConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    next();
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    res.status(500).json({ message: 'Database connection failed' });
  }
};

module.exports = connectDB;
