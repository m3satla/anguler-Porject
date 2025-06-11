const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');
const app = express();

// לפרס את ה-body JSON
app.use(express.json());

// הוספת static middleware לתמונות פרופיל
app.use('/uploads', express.static('uploads'));

// הגדרת רשימת מקורות מורשים ל-CORS
const whitelist = [
  'http://localhost:5000', // express
  'http://localhost:4200', // angular
];
const corsOptions = {
  origin: (origin, callback) => {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
};
app.use(cors(corsOptions)); // הפעלת CORS עם אפשרויות

// חיבור למונגו
mongoose.set("strictQuery", false);
mongoose.connect("mongodb://127.0.0.1:27017/BlackShop", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ Connection failed:", err));

// ייבוא ראוטרים
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");  // <-- הוספת ראוטר העגלה

// שימוש בראוטרים
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/carts", cartRoutes);  // <-- הוספת נתיב לעגלה

// הפעלת השרת
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
