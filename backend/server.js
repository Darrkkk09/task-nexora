

const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

let cart = []
let cartIdCounter = 1

// Mock products database
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "USB-C Cable",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Portable Charger",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Screen Protector Pack",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Phone Case",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
  },
  {
    id: 7,
    name: "Wireless Charger",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  },
  {
    id: 8,
    name: "Phone Stand",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
  },
]

// GET /api/products - Get all products
app.get("/api/products", (req, res) => {
  res.json(products)
})

// GET /api/cart - Get cart with total
app.get("/api/cart", (req, res) => {
  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product ? product.price * item.qty : 0)
  }, 0)

  res.json({
    items: cart,
    total: Number.parseFloat(total.toFixed(2)),
    itemCount: cart.reduce((sum, item) => sum + item.qty, 0),
  })
})

// POST /api/cart - Add item to cart
app.post("/api/cart", (req, res) => {
  try {
    const { productId, qty } = req.body
    
    if (!productId || !qty || qty < 1) {
      return res.status(400).json({ error: "Invalid productId or quantity" })
    }

    const existingItem = cart.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.qty += qty
    } else {
      cart.push({
        id: cartIdCounter++,
        productId,
        qty,
      })
    }

    res.json({ message: "Item added to cart", cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// DELETE /api/cart/:id - Remove item from cart
app.delete("/api/cart/:id", (req, res) => {
  try {
    const { id } = req.params
    cart = cart.filter((item) => item.id !== Number.parseInt(id))
    res.json({ message: "Item removed from cart", cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT /api/cart/:id - Update item quantity
app.put("/api/cart/:id", (req, res) => {
  try {
    const { id } = req.params
    const { qty } = req.body

    if (qty < 1) {
      cart = cart.filter((item) => item.id !== Number.parseInt(id))
    } else {
      const item = cart.find((item) => item.id === Number.parseInt(id))
      if (item) item.qty = qty
    }

    res.json({ message: "Cart updated", cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST /api/checkout - Process checkout
app.post("/api/checkout", (req, res) => {
  try {
    const { cartItems, customerName, customerEmail } = req.body

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: "Cart is empty" })
    }

    if (!customerName || !customerEmail) {
      return res.status(400).json({ error: "Name and email required" })
    }

    const total = cartItems.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId)
      return sum + (product ? product.price * item.qty : 0)
    }, 0)

    const receipt = {
      orderId: `ORD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      customer: {
        name: customerName,
        email: customerEmail,
      },
      items: cartItems.map((item) => {
        const product = products.find((p) => p.id === item.productId)
        return {
          name: product?.name,
          price: product?.price,
          quantity: item.qty,
          subtotal: (product?.price || 0) * item.qty,
        }
      }),
      total: Number.parseFloat(total.toFixed(2)),
    }

    // Clear cart after successful checkout
    cart = []
    cartIdCounter = 1

    res.json(receipt)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})


// const express = require('express')
// const cors = require('cors')
// const dotenv = require('dotenv')
// const mongoose = require('mongoose')
// const mongooseConfig = require('../backend/db.config')

// const {Product, CartItem } = require('./models/schemas')

// mongooseConfig();
// dotenv.config()

// const app = express()
// app.use(cors())
// app.use(express.json())


// let cart = []
// let cartIdCounter = 1

// // Mock products database
// const products = [
//   {
//     id: 1,
//     name: "Wireless Headphones",  
//     price: 79.99,
//     image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
//   },
//   {
//     id: 2,
//     name: "USB-C Cable",
//     price: 12.99,
//     image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
//   },
//   {
//     id: 3,
//     name: "Portable Charger",
//     price: 34.99,
//     image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
//   },
//   {
//     id: 4,
//     name: "Screen Protector Pack",
//     price: 9.99,
//     image: "https://images.unsplash.com/photo-1580910051074-3877e33b2dac?w=400&h=400&fit=crop",
//   },
//   {
//     id: 5,
//     name: "Phone Case",
//     price: 19.99,
//     image: "https://images.unsplash.com/photo-1611532736979-d9d9b1c1f5c8?w=400&h=400&fit=crop",
//   },
//   {
//     id: 6,
//     name: "Bluetooth Speaker",
//     price: 49.99,
//     image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
//   },
//   {
//     id: 7,
//     name: "Wireless Charger",
//     price: 24.99,
//     image: "https://images.unsplash.com/photo-1591290619735-8f1a80e5e6b1?w=400&h=400&fit=crop",
//   },
//   {
//     id: 8,
//     name: "Phone Stand",
//     price: 14.99,
//     image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
//   },
// ]

// // GET /api/products - Get all products
// // GET /api/products
// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Product.find()
//     res.json(products)
//   } catch (err) {
//     res.status(500).json({ error: err.message })
//   }
// })


// // GET /api/cart - Get cart with total

// app.get("/api/cart", async (req, res) => {
//   try {
//     const cartItems = await CartItem.find().populate("product")
//     const total = cartItems.reduce(
//       (sum, item) => sum + item.product.price * item.qty,
//       0
//     )
//     res.json({
//       items: cartItems,
//       total: Number(total.toFixed(2)),
//       itemCount: cartItems.reduce((sum, item) => sum + item.qty, 0),
//     })
//   } catch (err) {
//     res.status(500).json({ error: err.message })
//   }
// })

// // POST /api/cart
// app.post("/api/cart", async (req, res) => {
//   try {
//     const { productId, qty } = req.body
//     if (!productId || !qty || qty < 1)
//       return res.status(400).json({ error: "Invalid productId or qty" })

//     const existing = await CartItem.findOne({ product: productId })
//     if (existing) {
//       existing.qty += qty
//       await existing.save()
//       return res.json({ message: "Cart updated", item: existing })
//     }

//     const newItem = new CartItem({ product: productId, qty })
//     await newItem.save()
//     res.json({ message: "Item added", item: newItem })
//   } catch (err) {
//     res.status(500).json({ error: err.message })
//   }
// })


// // DELETE /api/cart/:id
// app.delete("/api/cart/:id", async (req, res) => {
//   try {
//     const { id } = req.params
//     const deleted = await CartItem.findByIdAndDelete(id)

//     if (!deleted) return res.status(404).json({ error: "Item not found" })

//     res.json({ message: "Item removed from cart" })
//   } catch (error) {
//     res.status(500).json({ error: error.message })
//   }
// })


// // POST /api/checkout - Process checkout
// app.post("/api/checkout", async (req, res) => {
//   try {
//     const { customerName, customerEmail } = req.body

//     if (!customerName || !customerEmail) {
//       return res.status(400).json({ error: "Name and email required" })
//     }

//     // Get all cart items from DB
//     const cartItems = await CartItem.find().populate("product")
//     if (!cartItems || cartItems.length === 0) {
//       return res.status(400).json({ error: "Cart is empty" })
//     }

//     const total = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0)

//     const receipt = {
//       orderId: `ORD-${Date.now()}`,
//       timestamp: new Date().toISOString(),
//       customer: {
//         name: customerName,
//         email: customerEmail,
//       },
//       items: cartItems.map((item) => ({
//         name: item.product.name,
//         price: item.product.price,
//         quantity: item.qty,
//         subtotal: item.product.price * item.qty,
//       })),
//       total: Number(total.toFixed(2)),
//     }

//     // Clear cart from DB
//     await CartItem.deleteMany({})

//     res.json(receipt)
//   } catch (error) {
//     res.status(500).json({ error: error.message })
//   }
// })


// const PORT = process.env.PORT || 5000
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`)
// })
