const Cart = require('../models/Cart');
const { Types } = require('mongoose');

const populateProducts = {
  path: 'items.productId',
  model: 'Product'
};

// קבלת עגלה לא משולמת לפי מייל (עגלה אחרונה)
exports.getCartByMail = async (req, res) => {
  const mail = req.params.mail;
  try {
    let cart = await Cart.findOne({ mail, paid: false })
      .sort({ createdAt: -1 })
      .populate(populateProducts);

    if (!cart) {
      cart = new Cart({ mail, items: [] });
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    console.error('Error fetching cart for mail:', mail, err);
    res.status(500).json({ error: 'שגיאה בשרת', details: err.message });
  }
};

// היסטוריית הזמנות ששולמו למייל
exports.getOrdersByMail = async (req, res) => {
  const mail = req.params.mail;
  try {
    const orders = await Cart.find({ mail, paid: true })
      .sort({ createdAt: -1 })
      .populate(populateProducts);

    res.json(orders);
  } catch (err) {
    console.error('Error fetching order history:', err);
    res.status(500).json({ error: 'שגיאה בשליפת היסטוריית הזמנות' });
  }
};

// תשלום על עגלה אחרונה
exports.payCartByMail = async (req, res) => {
  const mail = req.params.mail;
  try {
    const cart = await Cart.findOne({ mail, paid: false })
      .sort({ createdAt: -1 })
      .populate(populateProducts);

    if (!cart) return res.status(404).json({ error: 'לא נמצאה עגלה לא משולמת' });

    cart.paid = true;
    await cart.save();
    res.json({ message: 'התשלום בוצע בהצלחה', cart });
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// הוספת מוצר לעגלה
exports.addProductToCart = async (req, res) => {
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
    await cart.populate(populateProducts);

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: `שגיאה בשרת: ${err.message}` });
  }
};

// הסרת מוצר מהעגלה
exports.removeProductFromCart = async (req, res) => {
  const { email, productId } = req.body;

  try {
    const cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) return res.status(404).json({ error: 'עגלה לא קיימת' });

    cart.items = cart.items.filter(item => !item.productId.equals(productId));
    await cart.save();
    await cart.populate(populateProducts);

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// הגדלת כמות מוצר
exports.increaseProductQuantity = async (req, res) => {
  const { email, productId } = req.body;

  try {
    const cart = await Cart.findOne({ mail: email, paid: false });
    if (!cart) return res.status(404).json({ error: 'עגלה לא קיימת' });

    const item = cart.items.find(item => item.productId.equals(productId));
    if (item) {
      item.quantity++;
      await cart.save();
      await cart.populate(populateProducts);
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};

// הקטנת כמות מוצר
exports.decreaseProductQuantity = async (req, res) => {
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
      await cart.populate(populateProducts);
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
};
