const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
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


module.exports = mongoose.model('Product', ProductSchema);
