import mongoose from 'mongoose';

// Database connection function
const connectDB = async () => {
  try {
    // Connect to MongoDB using environment variable
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('Database connection error:', error.message);
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;