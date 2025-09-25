import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(`${process.env.MONGO_URI}${process.env.DB_NAME}`)
        if(conn)
        {
            console.log("Database connection successful");
        }
        else
        {
            console.log("Database connection failed!!");
        }
    } catch (error) {
        console.error(error);
    }
}