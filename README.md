# 🛒 MERN Full Stack E-Commerce Website

A modern full-stack E-Commerce web application built using the MERN stack. The project provides a complete online shopping experience with product browsing, shopping cart functionality, user authentication, and an admin dashboard for product management.

---

## 🚀 Features

### 👤 User Features
- User Registration & Login
- Browse products by category
- Product details page
- Add products to cart
- Update cart quantity
- Remove items from cart
- Responsive design for desktop and mobile
- Secure authentication using JWT

### 🛍️ Admin Features
- Admin Dashboard
- Add new products
- Upload product images
- Remove existing products
- View all products

---

## 🏗️ Project Structure

```
ECOMMERCE-APP/
│
├── frontend/      # React User Application
├── admin/         # React Admin Dashboard
└── backend/       # Node.js + Express API
```

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- CSS3
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer (Image Upload)

### Database
- MongoDB

---

## 📂 Folder Overview

### Frontend
Responsible for:
- Product Listing
- Product Details
- Shopping Cart
- Authentication
- Responsive UI

### Admin Panel
Responsible for:
- Product Management
- Image Upload
- Product Listing
- Product Deletion

### Backend
Responsible for:
- REST API
- Authentication
- Product CRUD Operations
- Image Upload
- MongoDB Integration

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/sonyjoshy/ECOMMERCE-APP.git
```

### 2. Navigate into the project

```bash
cd ECOMMERCE-APP
```

### 3. Install dependencies

#### Frontend

```bash
cd frontend
npm install
```

#### Admin

```bash
cd ../admin
npm install
```

#### Backend

```bash
cd ../backend
npm install
```

---

## ▶️ Running the Project

### Start Backend

```bash
cd backend
npm start
```

### Start Frontend

```bash
cd frontend
npm run dev
```

### Start Admin Panel

```bash
cd admin
npm run dev
```

---

## 🌐 Default Local URLs

| Application | URL |
|-------------|-----|
| Frontend | http://localhost:5173 |
| Admin | http://localhost:5174 *(or the port assigned by Vite)* |
| Backend API | http://localhost:4000 |

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=4000
```

---

## 📦 API Features

- User Registration
- User Login
- JWT Authentication
- Add Product
- Delete Product
- Get All Products
- Upload Images
- Cart Management

---

## 📱 Responsive Design

The application is designed to work across different screen sizes including:

- Desktop
- Laptop
- Tablet
- Mobile

---

## 📚 Learning Outcomes

This project helped strengthen practical knowledge of:

- Full Stack MERN Development
- RESTful API Development
- Authentication with JWT
- MongoDB Database Design
- Image Upload using Multer
- React State Management
- Routing with React Router
- CRUD Operations
- Client-Server Architecture

---

## 🔮 Future Improvements

- Product Search
- Product Filtering & Sorting
- Wishlist
- Online Payment Integration (Stripe/Razorpay)
- Order Tracking
- User Profile
- Product Reviews & Ratings
- Inventory Management
- Admin Analytics Dashboard

---

## 👨‍💻 Author

**Sony Joseph**

- GitHub: https://github.com/sonyjoshy
- LinkedIn: https://www.linkedin.com/in/sonyjoseph2004/

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
