const express = require('express');
const router = express.Router();

const {
  getCartByMail,
  getOrdersByMail,
  payCartByMail,
  addProductToCart,
  removeProductFromCart,
  increaseProductQuantity,
  decreaseProductQuantity
} = require('../controllers/cartController');

module.exports = router
  // 1. קבלת עגלה לא משולמת לפי מייל (עגלה אחרונה)
                 .get('/cart/:mail', getCartByMail)

  // 2. היסטוריית הזמנות ששולמו למייל
                 .get('/orders/:mail', getOrdersByMail)

  // 3. תשלום על עגלה אחרונה
                 .post('/cart/pay/:mail', payCartByMail)

  // 4. הוספת מוצר לעגלה
                  .post('/cart/add', addProductToCart)

  // 5. הסרת מוצר מהעגלה
                  .post('/cart/remove', removeProductFromCart)

  // 6. הגדלת כמות מוצר
                 .post('/cart/increase', increaseProductQuantity)

  // 7. הקטנת כמות מוצר
  .post('/cart/decrease', decreaseProductQuantity);
