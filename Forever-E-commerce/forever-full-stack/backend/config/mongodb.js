import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('error', (err) => {
        console.error("MongoDB connection error:", err);
    });

    mongoose.connection.on('connected', () => {
        console.log("DB Connected");
    })

    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)
    } catch (error) {
        console.error("Initial MongoDB connection failed:", error.message);
    }

}

export default connectDB;