// routes/users.js
const express = require('express');
const router = express.Router();

const {
  getUsers,
  registerUser,
  deleteUser,
  loginUser,
  getUserByEmail,
  getUserProfile
} = require('../controllers/user.controller'); // נניח שיש לך קובץ controllers/user.controller.js

const { upload } = require('../utils/storage'); // נניח שיש לך קובץ config/storage.js

module.exports = router.get('/', getUsers) // רישום משתמש חדש עם תמונת פרופיל
                        // מחיקת משתמש לפי אימייל
                        .post('/register', upload.single('profilePicture'), registerUser)
                        // התחברות לפי POST עם email ו-password ב-body (בלי הצפנה)
                        .delete('/deleteUser/:mail', deleteUser)
                        // כניסה למערכת - לפי ההנחיות
                        .get('/login/:mail/:password', loginUser)
                        // צפייה בפרופיל משתמש לפי אימייל
                        .get('/profile/:mail', getUserProfile)
                        // שליפת משתמש לפי אימייל (ה-route החסר שהוספנו)
                        .get('/email/:email', getUserByEmail);
