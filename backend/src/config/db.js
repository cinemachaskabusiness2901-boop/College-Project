import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("❌ MONGO_URI is not defined in environment variables");
      return false;
    }

    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(process.env.MONGO_URI, options);
    console.log("✅ MONGODB CONNECTED SUCCESSFULLY!");
    return true;
  } catch (error) {
    console.error("\n❌ Error connecting to MONGODB:", error.message);
    
    if (error.message.includes('whitelist') || error.message.includes('IP')) {
      console.error("\n⚠️  IP ADDRESS NOT WHITELISTED IN MONGODB ATLAS");
      console.error("To fix this:");
      console.error("1. Go to MongoDB Atlas Dashboard");
      console.error("2. Navigate to Network Access (or IP Whitelist)");
      console.error("3. Click 'Add IP Address'");
      console.error("4. Add your current IP or use '0.0.0.0/0' for development (less secure)");
      console.error("5. Wait a few minutes for changes to propagate");
    }
    
    console.error("\n📝 Note: Server will start but database features won't work until connection is established.");
    console.error("   You can retry the connection by restarting the server after fixing the issue.\n");
    return false;
  }
};
