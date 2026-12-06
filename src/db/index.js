import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dns from "node:dns"

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`MongoDB connection successful, DB Host : ${connectionInstance.connection.host}`)
    } catch(error){
        console.error("MongoDB connection Error ", error)
        process.exit(1)
    }
}

export default connectDB