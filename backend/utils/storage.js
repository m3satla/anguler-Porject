const multer = require('multer');
const path = require('path');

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

module.exports = {
  upload,
  storage
};
