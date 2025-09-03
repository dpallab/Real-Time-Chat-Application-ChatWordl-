import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        await mongoose.connect('mongodb+srv://Chat-App:1234@cluster0.pmvgngh.mongodb.net/')
        console.log("MongoDB connected")
    } catch (error) {
        console.log("error is", error);
    }
}
export default dbConnect