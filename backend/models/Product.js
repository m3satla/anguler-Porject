const mongoose = require('mongoose');
const Counter = require('./counter'); // מודל המונה
const ProductSchema = new mongoose.Schema({
  id: { type: Number, required: false, unique: true },
  name: { type: String, required: true },
  catalog: String,
  price: { type: Number, required: true },
  description: String,
  imgPath: String,
  category: String,
  cnt: { type: Number, default: 0 },        // מלאי
  mincnt: { type: Number, default: 0 },     // מלאי מינימלי
  isPopular: { type: Boolean, default: false }
});

ProductSchema.pre('save', async function (next) {
  if (this.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      { _id: 'productId' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.id = counter.seq;
  }
  next();
});


module.exports = mongoose.model('Product', ProductSchema);
