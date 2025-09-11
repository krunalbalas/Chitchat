import connectDB from "../config/db.js";

// Load all collection validators
import users from "../models/users.js";
import pendingUsers from "../models/pendingUsers.js";
import chats from "../models/chats.js";
import messages from "../models/messages.js";
import contacts from "../models/contacts.js";
import calls from "../models/calls.js";
import notifications from "../models/notifications.js";
import auditLogs from "../models/auditLogs.js";

const collections = [users, pendingUsers, chats, messages, contacts, calls, notifications, auditLogs];

export const initializeCollections = async () => {
  try {
    console.log("Initializing database collections...");
    const db = await connectDB();
    const collectionList = await db.listCollections().toArray();
    const existingCollectionNames = collectionList.map(col => col.name);

    for (const col of collections) {
      if (!existingCollectionNames.includes(col.name)) {
        try {
          await db.createCollection(col.name, { validator: col.validator });
          console.log(`Created collection: ${col.name}`);
        } catch (err) {
          console.error(`Error creating collection ${col.name}:`, err);
        }
      } else {
        console.log(`Collection already exists: ${col.name}`);
      }
    }
    console.log("Database collections initialization completed.");
  } catch (err) {
    console.error("Error initializing collections:", err);
    throw err; // Let the caller handle this error
  }
};
