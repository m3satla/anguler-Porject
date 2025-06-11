const express = require('express');
const router = express.Router();
const Cart = require('../src/models/Cart');
const Product = require('../src/models/Product');
const { Types } = require('mongoose');

// ========= קיימים =========

// 1. היסטוריית עגלות לפי מייל
router.get('/:mail', async (req, res) => {
  const mail = req.params.mail;
  try {
    const carts = await Cart.find({ mail }).sort({ createdAt: -1 });
    res.json(carts);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 2. צפייה בעגלה אחרונה לא משולמת
router.get('/cart/:mail', async (req, res) => {
  const mail = req.params.mail;
  try {
    let cart = await Cart.findOne({ mail, paid: false }).sort({ createdAt: -1 }).populate('items.productId');
    if (!cart) {
      cart = new Cart({ mail, items: [] });
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 3. תשלום על עגלה אחרונה
router.post('/cart/pay/:mail', async (req, res) => {
  const mail = req.params.mail;
  try {
    const cart = await Cart.findOne({ mail, paid: false }).sort({ createdAt: -1 });
    if (!cart) return res.status(404).json({ error: 'לא נמצאה עגלה לא משולמת' });

    cart.paid = true;
    await cart.save();
    res.json({ message: 'התשלום בוצע בהצלחה', cart });
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// ========= חדשים =========

// 4. הוספת מוצר לעגלה
router.post('/cart/add', async (req, res) => {
  const { email, productId } = req.body;

  if (!Types.ObjectId.isValid(productId)) {
    return res.status(400).json({ error: 'מזהה מוצר לא תקין' });
  }

  try {
    let cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) {
      cart = new Cart({ mail: email, items: [] });
    }

    const existingItem = cart.items.find(item => item.productId.equals(productId));
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({ productId, quantity: 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 5. הסרת מוצר מהעגלה
router.post('/cart/remove', async (req, res) => {
  const { email, productId } = req.body;

  try {
    const cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) return res.status(404).json({ error: 'עגלה לא קיימת' });

    cart.items = cart.items.filter(item => !item.productId.equals(productId));
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 6. הגדלת כמות מוצר
router.post('/cart/increase', async (req, res) => {
  const { email, productId } = req.body;

  try {
    const cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) return res.status(404).json({ error: 'עגלה לא קיימת' });

    const item = cart.items.find(item => item.productId.equals(productId));
    if (item) {
      item.quantity++;
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// 7. הקטנת כמות מוצר
router.post('/cart/decrease', async (req, res) => {
  const { email, productId } = req.body;

  try {
    const cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) return res.status(404).json({ error: 'עגלה לא קיימת' });

    const item = cart.items.find(item => item.productId.equals(productId));
    if (item) {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart.items = cart.items.filter(i => !i.productId.equals(productId));
      }
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

module.exports = router;
