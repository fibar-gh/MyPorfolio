const mongoose = require('mongoose');

async function connectDB() {
  try {
    mongoose.set('debug', true); // 🔥 shows real queries

    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected:", connection.connection.host);
  } catch (error) {
    console.error("FULL ERROR:", error); // 🔥 important
    process.exit(1);
  }
}

module.exports = connectDB;