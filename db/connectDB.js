const mongoose=require('mongoose')

const connectDB = async () => {
  try {
    const conn=await mongoose.connect('mongodb://localhost:27017/myDatabase', {})
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error)
    process.exit(1)
  }
}

module.exports = connectDB;