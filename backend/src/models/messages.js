export default {
  name: "messages",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["chat_id", "sender_id", "message_type", "sent_at"],
      properties: {
        chat_id: { bsonType: "objectId" },
        sender_id: { bsonType: "objectId" },
        message_type: {
          enum: ["text", "image", "video", "file", "voice", "sticker", "system"]
        },
        content: { bsonType: "object" },
        encryption: { bsonType: "object" },
        reply_to: { bsonType: "objectId" },
        reactions: { bsonType: "array" },
        status: { bsonType: "array" },
        sent_at: { bsonType: "date" },
        edited_at: { bsonType: "date" },
        deleted_at: { bsonType: "date" }
      }
    }
  }
};
