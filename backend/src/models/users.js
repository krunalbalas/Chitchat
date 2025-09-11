export default {
  name: "users",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "phone_number", "email", "password_hash"],
      properties: {
        username: { bsonType: "string" },
        first_name: { bsonType: "string" }, // Optional
        last_name: { bsonType: "string" },  // Optional
        display_name: { bsonType: "string" }, // Optional - for custom display names
        phone_number: { bsonType: "string" },
        email: { bsonType: "string" },
        password_hash: { bsonType: "string" },
        is_online: { bsonType: "bool" },
        last_seen: { bsonType: "date" },
        created_at: { bsonType: "date" },
        updated_at: { bsonType: "date" }
      }
    }
  }
};
