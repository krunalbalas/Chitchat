import connectDB from "../config/db.js";

// Load all collection validators
import users from "../models/users.js";
import chats from "../models/chats.js";
import messages from "../models/messages.js";
import contacts from "../models/contacts.js";
import calls from "../models/calls.js";
import notifications from "../models/notifications.js";
import auditLogs from "../models/auditLogs.js";

const collections = [users, chats, messages, contacts, calls, notifications, auditLogs];

(async () => {
  try {
    const db = await connectDB();
    const collectionList = await db.listCollections().toArray();
    const existingCollectionNames = collectionList.map(col => col.name);

    for (const col of collections) {
      if (!existingCollectionNames.includes(col.name)) {
        try {
          await db.createCollection(col.name, { validator: col.validator });
        } catch (err) {
            console.error(`Error creating collection ${col.name}:`, err);
        }
      }
    }
  } catch (err) {
    process.exit(1);
  }

  process.exit(0);
})();
