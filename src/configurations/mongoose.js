import mongoose from "mongoose";

export async function connectToMongoDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/E-Commerce');
        console.log("MongoDB Connectd")
    } catch (err) {
        console.log("ERROR =>", err)
        console.log("MongoDB Could Not Be Connected");
    }

}