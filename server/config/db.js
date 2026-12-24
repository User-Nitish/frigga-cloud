import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri || uri.includes('<db_password>')) {
    throw new Error(
      'MONGO_URI is missing or still contains <db_password>. Update server/.env with your MongoDB Atlas password.'
    );
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
}
