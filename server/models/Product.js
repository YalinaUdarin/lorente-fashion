const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // e.g., "Dresses", "Tops"
  price: { type: Number, required: true },
  image: { type: String, required: true },    // We will store the Image URL here
  inStock: { type: Boolean, default: true }
});

module.exports = mongoose.model('Product', ProductSchema);