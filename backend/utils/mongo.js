const mongoose = require("mongoose");

const connect = () => {
  require("dotenv").config();
  const dbURI = `mongodb://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_HOST}:${process.env.MONGO_PORT}/${process.env.MONGO_DB}`;
  // חיבור למונגו
  mongoose.set("strictQuery", false);
  console.log("🔗 Connecting to MongoDB...")

  mongoose.connect(dbURI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Connection failed:", err));
};

module.exports = connect; // ייצוא המודול כדי שניתן יהיה להשתמש בו בקבצים אחרים
