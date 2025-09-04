import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const client = new MongoClient(process.env.DATABASE_URL);

async function connectDB(){
    try{
    await client.connect();
    console.log("Connected to Database");
    return client.db(process.env.DATABASE_NAME);
    
    }catch(err){
        console.error("Database connection error:", err);
        process.exit(1);
    }
}

export default connectDB;