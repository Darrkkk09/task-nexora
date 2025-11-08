# Vibe Commerce - Shopping Cart App

A fully functional frontend-only shopping cart application built with React, Vite, and Tailwind CSS. Perfect for e-commerce UI screening assignments.

![preview](image.png)

## Features

- 8 mock e-commerce products with images
- Add/remove items from cart
- Update quantities in real-time
- Cart total calculation
- Checkout form with validation
- Order confirmation receipt modal
- Fully responsive design (mobile, tablet, desktop)
- Professional UI with Tailwind CSS
- No backend required - pure frontend state management

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS v3
- **Language**: 100% JSX (no TypeScript)

## Getting Started

### Installation

\`\`\`bash
npm install
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

The app will open at `http://localhost:5173`

### Build for Production

\`\`\`bash
npm run build
\`\`\`

## Project Structure

\`\`\`
src/
├── main.jsx              # React entry point
├── App.jsx               # Main app component with state management
├── index.css             # Tailwind and global styles
└── components/
    ├── ProductGrid.jsx   # Products display grid
    ├── CartView.jsx      # Shopping cart view
    ├── Checkout.jsx      # Checkout form component
    └── ReceiptModal.jsx  # Order confirmation modal

index.html               # HTML entry point
vite.config.js          # Vite configuration
tailwind.config.js      # Tailwind CSS configuration
postcss.config.js       # PostCSS configuration
\`\`\`

## Features Implemented

✅ 8 mock products with real images and pricing
✅ Add to cart with quantity selection
✅ Shopping cart view with item management
✅ Update quantities and remove items
✅ Real-time cart total and item counter
✅ Checkout form with name & email validation
✅ Order confirmation receipt modal
✅ Responsive grid layout (1/2/4 columns)
✅ Sticky header with cart badge
✅ Professional Tailwind CSS styling
✅ Smooth transitions and hover effects
✅ Error handling and validation
✅ 100% pure JSX (no TypeScript)

## How to Use

1. **Browse Products**: View the featured products grid
2. **Select Quantity**: Choose desired quantity from dropdown
3. **Add to Cart**: Click "Add" button to add item to cart
4. **View Cart**: Click "Cart" in header to see all items
5. **Manage Items**: Update quantities or remove items
6. **Checkout**: Click "Proceed to Checkout"
7. **Enter Details**: Fill in name and email
8. **Complete Purchase**: Click "Complete Purchase" to see receipt
9. **Continue Shopping**: Click button to return to products

## Component Overview

### App.jsx
Main component managing global state:
- Cart items and quantities
- Product data
- Checkout form state
- Receipt modal state

### ProductGrid.jsx
Displays all 8 products in a responsive grid with:
- Product images
- Product names and prices
- Quantity selector
- Add to cart button

### CartView.jsx
Shows shopping cart with:
- Product table with images
- Quantity inputs
- Remove buttons
- Cart total
- Proceed to checkout button

### Checkout.jsx
Checkout form with:
- Name input field
- Email input field
- Order summary sidebar
- Submit and cancel buttons

### ReceiptModal.jsx
Order confirmation modal showing:
- Order ID and timestamp
- Customer information
- List of purchased items
- Order total
- Continue shopping button

## Responsive Design

- **Mobile (< 640px)**: Single column product grid
- **Tablet (640px - 1024px)**: 2-column product grid
- **Desktop (> 1024px)**: 4-column product grid

All components adapt perfectly to any screen size with Tailwind CSS responsive classes.

## Styling Approach

Pure Tailwind CSS with:
- Consistent color palette (blue, green, red, slate)
- Smooth transitions and hover effects
- Shadow depths for visual hierarchy
- Responsive spacing and padding
- Professional typography

## Code Quality

- Clean, modular component structure
- Reusable state management patterns
- Comprehensive error handling
- Input validation on forms
- Type-safe number parsing
- Proper formatting of currency values

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### Other Hosting
1. Run `npm run build`
2. Deploy `dist` folder to any static hosting service

## Future Enhancements

- Add to favorites feature
- Product search and filtering
- Payment gateway integration
- User authentication
- Order history
- Product reviews
- Wishlist functionality

---

**Ready to use for your e-commerce screening assignment!**
