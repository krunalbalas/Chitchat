export default {
  name: "contacts",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["user_id"],
      properties: {
        user_id: { bsonType: "objectId" },
        contacts: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["contact_user_id"],
            properties: {
              contact_user_id: { bsonType: "objectId" },
              is_blocked: { bsonType: "bool" },
              is_favorite: { bsonType: "bool" },
              added_at: { bsonType: "date" }
            }
          }
        }
      }
    }
  }
};
