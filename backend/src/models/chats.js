export default {
  name: "chats",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["chat_type", "participants"],
      properties: {
        chat_type: { enum: ["direct", "group"] },
        participants: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["user_id", "role"],
            properties: {
              user_id: { bsonType: "objectId" },
              role: { enum: ["admin", "member"] },
              joined_at: { bsonType: "date" }
            }
          }
        },
        group_info: { bsonType: "object" },
        last_message: { bsonType: "object" },
        created_at: { bsonType: "date" },
        updated_at: { bsonType: "date" }
      }
    }
  }
};
