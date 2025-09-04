export default {
  name: "users",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "phone_number", "email"],
      properties: {
        username: { bsonType: "string" },
        phone_number: { bsonType: "string" },
        email: { bsonType: "string" },
        is_online: { bsonType: "bool" },
        last_seen: { bsonType: "date" }
      }
    }
  }
};
