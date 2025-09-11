export default {
  name: "pending_users",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "otp", "userData", "createdAt"],
      properties: {
        email: { bsonType: "string" },
        otp: { bsonType: "string" },
        userData: { bsonType: "object" },
        createdAt: { bsonType: "date" },
        expiresAt: { bsonType: "date" }
      }
    }
  }
};
