import mongoose from "mongoose";

// Connect db
export const connectDB = async () => {
    try{
        mongoose.connection.on('connected', ()=>console.log('Database Connected'));

        await mongoose.connect(`${process.env.MONGODB_URL}/Login-Form`)
    } catch (error) {
        console.log(error);
    }
}