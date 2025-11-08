const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: String,
});

const cartItemSchema = new mongoose.Schema({
 product: { type: mongoose.Schema.Types.ObjectId, 
    ref: "Product", 
    required: true
 },
 qty: { type: Number, default: 1 },
});

const Product = mongoose.model("Product", productSchema);
const CartItem = mongoose.model("CartItem", cartItemSchema);

module.exports = { Product, CartItem };
