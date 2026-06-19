const mongoose = require("mongoose");

const connectDB = async () => {
  // Check karo ki .env se URI load ho rahi hai ya nahi
  console.log("MONGO_URI:", process.env.MONGO_URI);

  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ Database Error:");
    console.error(error); // Poora error print karega

    process.exit(1);
  }
};

module.exports = connectDB;