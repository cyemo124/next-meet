import mongoose from "mongoose";

export default async function dbconnect() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("database connected");
  } catch (error) {
    console.log("Error in connection", error);
  }
}