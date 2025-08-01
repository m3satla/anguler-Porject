const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * נתיב לקבלת מוצר לפי מזהה (ID).
 * נשלח GET ל-/product/:id
 * מחזיר מוצר ספציפי או שגיאה אם לא נמצא.
 */
router.get('/product/:id', productController.getProductById);

/**
 * נתיב לקבלת כל המוצרים.
 * נשלח GET ל-/
 * מחזיר רשימה של כל המוצרים במסד.
 */
router.get('/', productController.getAllProducts);

/**
 * נתיב לקבלת מוצרים פופולריים בלבד.
 * נשלח GET ל-/showPopular
 * מחזיר רשימת מוצרים עם isPopular = true.
 */
router.get('/showPopular', productController.getPopularProducts);

/**
 * נתיב לקבלת מוצרים לפי קטגוריה.
 * נשלח GET ל-/:category
 * מחזיר רשימת מוצרים שמתאימים לקטגוריה שנשלחה בפרמטר.
 */
router.get('/:category', productController.getProductsByCategory);

/**
 * נתיב להוספת מוצר חדש.
 * נשלח POST ל-/addProduct
 * מקבל פרטי מוצר ב-body ושומר במסד.
 */
router.post('/addProduct', productController.addProduct);

/**
 * נתיב לעדכון מוצר לפי מזהה (ID).
 * נשלח PUT ל-/updateProduct/:id
 * מקבל נתוני עדכון ב-body ומעדכן את המוצר.
 */
router.put('/updateProduct/:id', productController.updateProduct);

/**
 * נתיב למחיקת מוצר לפי מזהה (ID).
 * נשלח DELETE ל-/deleteProduct/:id
 * מוחק את המוצר המתאים ומחזיר הודעה.
 */
router.delete('/deleteProduct/:id', productController.deleteProduct);

module.exports = router;
