const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const products = require('../data/products.json');

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId || 'demo-user';
    const items = await CartItem.find({ userId });
    const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0);
    res.json({ cart: { items, subtotal } });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load cart' });
  }
});

// POST /api/cart
router.post('/', async (req, res) => {
  try {
    const { productId, qty = 1, userId = 'demo-user' } = req.body;
    const prod = products.find(p => p.id === productId);
    if(!prod) return res.status(404).json({ error: 'Product not found' });

    let existing = await CartItem.findOne({ productId, userId });
    if(existing) {
      existing.qty += qty;
      await existing.save();
      return res.json({ item: existing });
    }

    const item = new CartItem({ productId, name: prod.name, price: prod.price, qty, userId });
    await item.save();
    res.status(201).json({ item });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// POST /api/cart/checkout
router.post('/checkout', async (req, res) => {
  try {
    const { cartItems = [], name, email, userId = 'demo-user' } = req.body;
    const total = cartItems.reduce((s,it)=> s + Number(it.price) * Number(it.qty), 0);
    const receipt = { id: `rcpt_${Date.now()}`, name, email, total, timestamp: new Date().toISOString(), items: cartItems };
    await CartItem.deleteMany({ userId });
    res.json({ receipt });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

module.exports = router;
