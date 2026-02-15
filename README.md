# Grocery E-commerce React App

A modern, frontend-only grocery e-commerce website built with React, Vite, and Tailwind CSS.

## Features
- **Browse Products**: Filter by categories, sort by price, and search functionality.
- **Cart Management**: Add/remove items, adjust quantities, real-time totals.
- **Persistent State**: Cart data is saved to `localStorage`.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **Modern UI**: Clean, professional interface with toast notifications and animations.

## Tech Stack
- React (Vite)
- Tailwind CSS
- React Router DOM
- Context API + useReducer
- Framer Motion
- React Toastify

## Getting Started

### Prerequisites
- Node.js installed (v16 or higher recommended)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pattu
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

**Development Mode:**
To start the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

**Production Build:**
To build the app for production:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## Project Structure
- `/src/components`: Reusable UI components (Navbar, ProductCard, etc.)
- `/src/pages`: Main application pages (Home, Shop, Cart, etc.)
- `/src/context`: State management (CartContext)
- `/src/data`: Mock data (products.json)

## License
MIT
