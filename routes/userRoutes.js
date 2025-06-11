// routes/users.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../src/models/User');

// הגדרת storage עבור multer לשמירת קבצים בתיקייה uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const filename = file.fieldname + '-' + Date.now() + ext;
    cb(null, filename);
  }
});
const upload = multer({ storage });

// רישום משתמש חדש עם תמונת פרופיל
router.post('/register', upload.single('profilePicture'), async (req, res) => {
  try {
    const userData = req.body;
    if (req.file) {
      userData.profilePicture = req.file.filename;
    }
    const newUser = new User(userData);
    await newUser.save();
    const userToReturn = { email: newUser.email, name: newUser.firstName + ' ' + newUser.lastName };
    res.status(201).json(userToReturn);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה ברישום', details: err.message });
  }
});

// מחיקת משתמש לפי אימייל
router.delete('/deleteUser/:mail', async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.mail);
    const deleted = await User.findOneAndDelete({ email });
    if (!deleted) return res.status(404).json({ error: 'משתמש לא נמצא' });
    res.json({ message: 'המשתמש נמחק בהצלחה' });
  } catch (err) {
    res.status(500).json({ error: 'שגיאה במחיקה', details: err.message });
  }
});


// התחברות לפי POST עם email ו-password ב-body (בלי הצפנה)
// כניסה למערכת - לפי ההנחיות
router.get('/login/:mail/:password', async (req, res) => {
  try {
    const { mail, password } = req.params;
    const user = await User.findOne({ email: mail, password });
    if (!user) {
      return res.status(401).json({ error: 'אימייל או סיסמה שגויים' });
    }
    res.json({ email: user.email, name: user.firstName + ' ' + user.lastName, profilePicture: user.profilePicture });
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});


// צפייה בפרופיל משתמש לפי אימייל
router.get('/profile/:mail', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.mail }).select('-password');
    if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// שליפת משתמש לפי אימייל (ה-route החסר שהוספנו)
router.get('/email/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }).select('-password');
    if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת', details: err.message });
  }
});

module.exports = router;
