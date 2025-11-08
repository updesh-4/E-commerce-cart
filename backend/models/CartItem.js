const mongoose = require('mongoose');
const CartItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  qty: { type: Number, default: 1 },
  userId: { type: String, default: 'demo-user' }
}, { timestamps: true });

module.exports = mongoose.model('CartItem', CartItemSchema);
