const Product = require('../models/Product');

// 1. GET מוצר לפי ID
exports.getProductById = async (req, res) => {
  const id = req.params.id;

  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ error: 'המוצר לא נמצא' });
    }
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: 'מזהה לא תקין' });
  }
};

// 2. הצגת כל המוצרים
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// 3. הצגת מוצרים פופולריים
exports.getPopularProducts = async (req, res) => {
  try {
    const products = await Product.find({ isPopular: true });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// 4. הצגת לפי קטגוריה
exports.getProductsByCategory = async (req, res) => {
  const category = req.params.category;
  try {
    const products = await Product.find({ category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// 5. הוספת מוצר חדש
exports.addProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 6. עדכון מוצר לפי ID
exports.updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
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
};

// 7. מחיקת מוצר לפי ID
exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'המוצר לא נמצא' });
    }
    res.json({ message: 'המוצר נמחק בהצלחה' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
