const User = require('../models/User');
module.exports = {
  getUsers: async (req, res) => {
    try {
      const users = await User.find().select('-password'); // לא לשלוח סיסמאות
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: 'שגיאה בשרת', details: err.message });
    }
  },
  registerUser: async (req, res) => {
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
  },
  deleteUser: async (req, res) => {
    try {
      const email = decodeURIComponent(req.params.mail);
      const deleted = await User.findOneAndDelete({ email });
      if (!deleted) return res.status(404).json({ error: 'משתמש לא נמצא' });
      res.json({ message: 'המשתמש נמחק בהצלחה' });
    } catch (err) {
      res.status(500).json({ error: 'שגיאה במחיקה', details: err.message });
    }
  },
  loginUser: async (req, res) => {
    try {
      const { mail, password } = req.params;
      const user = await User.findOne({ email: mail, password });
      if (!user) {
        return res.status(401).json({ error: 'אימייל או סיסמה שגויים' });
      }
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: 'שגיאה בשרת' });
    }
  },
  getUserProfile: async (req, res) => {
    try {
      const user = await User.findOne({ email: req.params.mail }).select('-password');
      if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: 'שגיאה בשרת' });
    }
  },
  getUserByEmail: async (req, res) => {
    try {
      const user = await User.findOne({ email: req.params.email }).select('-password');
      if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: 'שגיאה בשרת', details: err.message });
    }
  }
}
