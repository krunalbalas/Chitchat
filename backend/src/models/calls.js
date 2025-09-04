export default {
  name: "calls",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["call_type", "participants", "started_at"],
      properties: {
        call_type: { enum: ["voice", "video"] },
        participants: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["user_id", "status"],
            properties: {
              user_id: { bsonType: "objectId" },
              status: { enum: ["joined", "missed", "left"] },
              joined_at: { bsonType: "date" },
              left_at: { bsonType: "date" }
            }
          }
        },
        initiated_by: { bsonType: "objectId" },
        chat_id: { bsonType: "objectId" },
        started_at: { bsonType: "date" },
        ended_at: { bsonType: "date" },
        duration_sec: { bsonType: "int" }
      }
    }
  }
};
