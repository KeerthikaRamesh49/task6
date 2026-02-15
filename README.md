# Product & Buyer Management System

A full-stack web application for managing products and buyers with comprehensive search, update, and role-based access control features.

## Features

### Product Management
- ✅ Add, edit, and delete products
- ✅ Search products by name, description, category, or tags
- ✅ Filter by price range and category
- ✅ Role-based permissions (admin, seller, buyer)
- ✅ Stock management
- ✅ Image URL support

### Buyer Management
- ✅ Add, edit, and delete buyer records
- ✅ Search buyers by name, email, or company
- ✅ Filter by location (city, state, country)
- ✅ Purchase history tracking
- ✅ Address management

### User Authentication & Authorization
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Secure API endpoints

### Search & Filtering
- ✅ Real-time search functionality
- ✅ Advanced filtering options
- ✅ Pagination support
- ✅ Case-insensitive search
- ✅ Partial match support

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS** for cross-origin requests

### Frontend
- **React** with React Router
- **Bootstrap** for responsive UI
- **Axios** for API calls
- **React Toastify** for notifications
- **React Icons** for UI elements

## Project Structure

```
task6/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Buyer.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── buyers.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.js
│   │   │   │   └── Register.js
│   │   │   ├── products/
│   │   │   │   ├── ProductList.js
│   │   │   │   └── ProductForm.js
│   │   │   ├── buyers/
│   │   │   │   ├── BuyerList.js
│   │   │   │   └── BuyerForm.js
│   │   │   ├── Navbar.js
│   │   │   └── Dashboard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/product-buyer-db
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

4. Start MongoDB service (if using local MongoDB)

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

### Running the Application

1. Ensure MongoDB is running
2. Start the backend server (`npm run dev` in backend directory)
3. Start the frontend server (`npm start` in frontend directory)
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with search/filter/pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (admin/seller only)
- `PUT /api/products/:id` - Update product (admin/seller only)
- `DELETE /api/products/:id` - Delete product (admin/seller only)

### Buyers
- `GET /api/buyers` - Get all buyers (admin/seller only)
- `GET /api/buyers/:id` - Get single buyer (admin/seller only)
- `POST /api/buyers` - Create new buyer (admin/seller only)
- `PUT /api/buyers/:id` - Update buyer (admin/seller only)
- `DELETE /api/buyers/:id` - Delete buyer (admin/seller only)

## User Roles

- **Admin**: Full access to all features
- **Seller**: Can manage products and buyers
- **Buyer**: Can only view products

## Search Features

### Product Search
- Search by: name, description, category, tags
- Filters: price range, category, seller
- Pagination: 10 items per page

### Buyer Search
- Search by: name, email, company
- Filters: city, state, country
- Pagination: 10 items per page

## Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.