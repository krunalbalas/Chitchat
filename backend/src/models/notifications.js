export default {
  name: "notifications",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["user_id", "title", "created_at"],
      properties: {
        user_id: { bsonType: "objectId" },
        title: { bsonType: "string" },
        body: { bsonType: "string" },
        data: { bsonType: "object" },
        is_read: { bsonType: "bool" },
        created_at: { bsonType: "date" }
      }
    }
  }
};
