# Product Discovery - Next.js E-Commerce Application

A modern, full-featured e-commerce application built with Next.js 16 (App Router), featuring authentication, product management, and a beautiful dark mode interface.

## 🚀 Features

### Core Features
- **Landing Page** - Beautiful homepage with 7 sections (Hero, Features, About, Products, How It Works, Testimonials, CTA)
- **Authentication System** - Mock login with cookie-based session management
- **Product Listing** - Browse all products with detailed information
- **Product Details** - View individual product pages with full specifications
- **Protected Routes** - Add new products (requires authentication)
- **Toast Notifications** - Real-time feedback for user actions
- **Dark Mode** - Full dark mode support with theme toggle
- **Responsive Design** - Mobile-first design using Tailwind CSS

### Technical Features
- Next.js 16 App Router
- Server-side rendering (SSR)
- Cookie-based authentication
- JSON file-based data storage
- API routes for CRUD operations
- Middleware for route protection
- Modern UI with Tailwind CSS

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🛠️ Installation & Setup

1. **Clone or navigate to the project directory**
   ```bash
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Credentials

Use these credentials to test the authentication:
- **Email**: `admin@example.com`
- **Password**: `admin123`

## 📁 Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.js      # Login API
│   │   │   │   └── logout/route.js     # Logout API
│   │   │   └── products/route.js       # Products CRUD API
│   │   ├── items/
│   │   │   ├── [id]/page.js           # Product detail page
│   │   │   └── page.js                # Products list page
│   │   ├── add-item/page.js           # Add product (protected)
│   │   ├── login/page.js              # Login page
│   │   ├── page.js                    # Landing page
│   │   ├── layout.js                  # Root layout
│   │   └── globals.css                # Global styles
│   └── components/
│       ├── Navbar.js                  # Navigation component
│       ├── Footer.js                  # Footer component
│       ├── ThemeProvider.js           # Theme context
│       └── ThemeToggle.js             # Dark mode toggle
├── lib/
│   └── auth.js                        # Authentication utilities
├── data/
│   └── products.json                  # Product database
├── middleware.js                      # Route protection
└── package.json

```

## 🗺️ Routes

### Public Routes
- `/` - Landing page with 7 sections
- `/items` - Browse all products
- `/items/[id]` - View product details
- `/login` - User login

### Protected Routes (Requires Authentication)
- `/add-item` - Add new product

### API Routes
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create new product

## 🎨 Landing Page Sections

1. **Navbar** - Navigation with links to Home, Items, and Login
2. **Hero** - Eye-catching introduction with CTA buttons
3. **Features** - Showcase of key platform features
4. **About** - Company information and statistics
5. **Products** - Featured product showcase
6. **How It Works** - 3-step process explanation
7. **Testimonials** - Customer reviews and feedback
8. **CTA** - Newsletter signup section
9. **Footer** - Links and company information

## 🔧 Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: JavaScript (React 19)
- **Styling**: Tailwind CSS 4
- **Authentication**: Cookie-based sessions
- **Notifications**: react-hot-toast
- **Icons**: Material Symbols
- **Data Storage**: JSON files

## 📝 Key Implementation Details

### Authentication
- Mock authentication using hardcoded credentials
- Secure cookie storage with httpOnly flag
- Session persistence for 7 days
- Middleware-based route protection

### Data Management
- Products stored in `data/products.json`
- File-based CRUD operations
- Auto-incrementing product IDs
- Server-side data fetching

### Route Protection
- Middleware intercepts protected routes
- Redirects unauthenticated users to login
- Prevents authenticated users from accessing login page

### UI/UX Features
- Smooth transitions and animations
- Hover effects on interactive elements
- Loading states for async operations
- Toast notifications for user feedback
- Fully responsive design
- Dark mode with persistent theme

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🌟 Usage Guide

### Browsing Products
1. Visit the homepage at `/`
2. Click "Start Exploring" or navigate to "Items" in the navbar
3. Browse the product catalog
4. Click any product to view details

### Adding Products (Requires Login)
1. Click "Login" in the navbar
2. Enter demo credentials
3. Navigate to "Add Product" (visible after login)
4. Fill in product details
5. Submit to add the product
6. Toast notification confirms success

### Logging Out
1. Click "Logout" button in navbar (visible when logged in)
2. Redirected to homepage

## 🎯 Future Enhancements

- NextAuth.js integration for social login (Google, GitHub)
- Database integration (PostgreSQL, MongoDB)
- Shopping cart functionality
- User registration
- Product search and filtering
- Payment integration
- Order management
- User profiles
- Product reviews and ratings

## 📄 License

This project is for educational purposes.

## 👨‍💻 Author

Built with Next.js 16 and modern web technologies.

---

**Note**: This application uses mock authentication and file-based storage for demonstration purposes. For production use, implement proper authentication (NextAuth.js) and database integration.
