const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: { type: String },   // אופציונלי - שימור מידע גם אם המוצר נמחק
  price: { type: Number },  // אופציונלי - שימור המחיר המקורי
  quantity: {
    type: Number,
    required: true,
    default: 1
  }
});

const CartSchema = new mongoose.Schema({
  mail: {
    type: String,
    required: true,
    match: [/.+@.+\..+/, 'כתובת מייל לא תקינה']
  },
  items: [CartItemSchema],
  paid: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true  // מוסיף שדות createdAt ו-updatedAt אוטומטית
});

module.exports = mongoose.model('Cart', CartSchema);
