import mongoose from "mongoose"
require('dotenv').config();

const dbUrl: string = process.env.MONGODB_URI || "";

export const connectDB = async () => {
    try {
        await mongoose.connect(dbUrl).then((data: any) => { console.log(`MongoDB connected with server: ${data.connection.host}`) });

    } catch (error: any) {
        console.log("MongoDB connection failed");
        setTimeout(connectDB, 5000);
    }
}
