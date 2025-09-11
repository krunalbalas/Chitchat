import connectDB from "../config/db.js";
import { ObjectId } from 'mongodb';

// Initialize database connection and Users collection
let db,Users;
try{
  db = await connectDB();
  Users = db.collection("users");
}catch(err){
  throw new Error("Database connection error:", err);
}

export const getProfileInfo = async (req, res) => {
  try {
    // Convert string ID from JWT to ObjectId for MongoDB query
    // Check if req.user.id is already ObjectId or string
    const userId = ObjectId.isValid(req.user.id) ? new ObjectId(req.user.id) : req.user.id;
    const user = await Users.findOne({ _id: userId });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    // Don't send sensitive information like password
    const { password_hash, ...userInfo } = user;
    res.status(200).json(userInfo);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfileInfo = async (req, res) => {
  try {
    const updateData = req.body;

    // Convert string ID from JWT to ObjectId for MongoDB query
    const userId = ObjectId.isValid(req.user.id) ? new ObjectId(req.user.id) : req.user.id;
    const isUserExists = await Users.findOne({ _id: userId });

    if (!isUserExists) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update using the user ID from JWT (converted to ObjectId)
    const result = await Users.updateOne(
      { _id: userId }, 
      { $set: updateData }
    );
    
    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "No Data To Update" });
    }
    
    res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    // Convert string ID from JWT to ObjectId for MongoDB query
    const userId = ObjectId.isValid(req.user.id) ? new ObjectId(req.user.id) : req.user.id;
    
    const result = await Users.deleteOne({ _id: userId });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.status(200).json({ message: "Profile deleted successfully" });
  } catch (error) {
    console.error("Error deleting user profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
