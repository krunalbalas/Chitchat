export default {
  name: "audit_logs",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["action", "user_id", "created_at"],
      properties: {
        action: { bsonType: "string" },
        user_id: { bsonType: "objectId" },
        context: { bsonType: "object" },
        created_at: { bsonType: "date" }
      }
    }
  }
};
