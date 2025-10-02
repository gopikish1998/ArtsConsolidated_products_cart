# DummyShop - E-commerce Demo

A simple e-commerce demo built with Next.js and DummyJSON API, featuring product listing, product details, and cart functionality.

## Features

- Browse products with infinite scroll
- View detailed product information
- Add/remove items from cart
- Persistent cart state using localStorage
- Responsive design

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```
3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [DummyJSON](https://dummyjson.com/) - Mock API data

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

## Known Limitations

- Cart state is only persisted in localStorage (clears when browser data is cleared)
- No user authentication
- No real payment processing
- Limited error handling for API failures

## Future Improvements

- Add product search and filtering
- Implement user authentication
- Add product categories
- Add product reviews
- Improve loading states
- Add tests

## License

MIT
