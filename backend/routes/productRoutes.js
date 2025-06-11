const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const {isNumberLike} = require('../utils/isNumber'); // נניח שיש לך פונקציה לבדוק אם ערך הוא מספר
// GET מוצר לפי id - חייב להיות לפני ה-route של קטגוריה
router.get('/product/:id', async (req, res) => {
  const id = req.params.id;
  if (!isNumberLike(id)) {
    return res.status(400).json({ error: 'מזהה לא תקין' });
  }

  try {
    const product = await Product.findOne({id});
    if (!product) {
      return res.status(404).json({ error: 'המוצר לא נמצא' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 1. הצגת כל המוצרים
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 2. הצגת לפי קטגוריה - שים לב לנתיב!
router.get('/:category', async (req, res, next) => {
  const category = req.params.category;
  try {
    if (category === 'showPopular') return next();
    const products = await Product.find({ category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 3. הצגת מוצרים פופולריים
router.get('/showPopular', async (req, res) => {
  try {
    const products = await Product.find({ isPopular: "true" });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 4. הוספת מוצר חדש
router.post('/addProduct', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 5. עדכון מוצר
router.put('/updateProduct/:num', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.num,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ error: 'המוצר לא נמצא' });
    }
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 6. מחיקת מוצר
router.delete('/deleteProduct/:num', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.num);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'המוצר לא נמצא' });
    }
    res.json({ message: 'המוצר נמחק בהצלחה' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
