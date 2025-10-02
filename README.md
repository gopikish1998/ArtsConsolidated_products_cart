# DummyShop - E-commerce Demo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20in%20Browser-blue?style=for-the-badge)](https://artsconsolidated-products-cart.netlify.app/)
[![GitHub](https://img.shields.io/badge/View%20on%20GitHub-181717?style=for-the-badge&logo=github)](https://github.com/gopikish1998/ArtsConsolidated_products_cart)

A simple e-commerce demo built with Next.js and DummyJSON API, featuring product listing, product details, and cart functionality. This project showcases modern web development practices with a clean, responsive UI.

## Features

- 🛒 **Shopping Cart** - Add/remove items with persistent cart state
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- ⚡ **Fast Performance** - Built with Next.js for optimized loading
- 🎨 **Modern UI** - Clean interface with Tailwind CSS
- 🌐 **Real Data** - Fetches products from DummyJSON API
- ♿ **Accessible** - Built with accessibility in mind

## 🚀 Getting Started

### Prerequisites
- Node.js 16.8 or later
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/gopikish1998/ArtsConsolidated_products_cart.git
   cd ArtsConsolidated_products_cart
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production
```bash
npm run build
npm start
```

## 🛠 Tech Stack

- **Frontend Framework**: [Next.js](https://nextjs.org/) 14 (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **API**: [DummyJSON](https://dummyjson.com/)
- **Deployment**: [Netlify](https://www.netlify.com/)

## Project Structure

```
src/
  app/                    # App router pages
    cart/                 # Cart page
    products/[id]/        # Product detail page
    layout.tsx            # Root layout
    page.tsx              # Home page
  components/             # Reusable components
  store/                  # State management
```

## 🧠 Thought Process & Trade-offs

### Key Decisions
1. **State Management**: Chose Zustand over Redux for its simplicity and minimal boilerplate
2. **Styling**: Used Tailwind CSS for rapid development and consistent design
3. **API**: Leveraged DummyJSON for mock data to focus on frontend implementation
4. **Routing**: Utilized Next.js App Router for better performance and modern features

### Trade-offs
- **Performance vs. Features**: Chose to implement core features first before advanced optimizations
- **Simplicity**: Kept the codebase simple and maintainable over complex optimizations
- **Development Speed**: Used existing solutions (like DummyJSON) to speed up development

## ⚠️ Known Limitations

- **Persistence**: Cart data is stored in localStorage and will be cleared if browser data is cleared
- **Authentication**: No user authentication system implemented
- **Payments**: No real payment processing (demo only)
- **Error Handling**: Basic error handling for API failures
- **Testing**: Limited test coverage (would add more tests in a production environment)

## 🚀 Future Improvements

### High Priority
- [ ] Implement product search and filtering
- [ ] Add user authentication
- [ ] Improve error handling and loading states
- [ ] Add comprehensive test coverage

### Medium Priority
- [ ] Add product categories and filtering
- [ ] Implement product reviews and ratings
- [ ] Add order history
- [ ] Improve mobile experience

### Nice to Have
- [ ] Dark mode support
- [ ] Wishlist functionality
- [ ] Product comparison feature
- [ ] Multi-language support

## License

MIT
