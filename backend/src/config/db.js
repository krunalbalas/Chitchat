import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const client = new MongoClient(process.env.DATABASE_URL);

async function connectDB(){
    try{
        await client.connect();
        console.log("Connected to MongoDB");
        
        const db = client.db(process.env.DATABASE_NAME);
        
        // Check if database exists, if not it will be created automatically when first document is inserted
        const admin = client.db().admin();
        const databases = await admin.listDatabases();
        const dbExists = databases.databases.some(database => database.name === process.env.DATABASE_NAME);
        
        if (!dbExists) {
            console.log(`Database '${process.env.DATABASE_NAME}' does not exist. It will be created automatically when first document is inserted.`);
        } else {
            console.log(`Connected to existing database: ${process.env.DATABASE_NAME}`);
        }
        
        return db;
    
    }catch(err){
        console.error("Database connection error:", err);
        process.exit(1);
    }
}

export default connectDB;