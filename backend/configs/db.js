import mongoose from 'mongoose';

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(`${process.env.MONGODB_URI}/VegWorld`);
    console.log(`⚡ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
  }
};

export default connectDb;
