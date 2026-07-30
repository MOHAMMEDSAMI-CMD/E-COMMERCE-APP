# 🛍️ Forever - Full Stack E-Commerce Website

A modern **full-stack e-commerce platform** built using the **MERN Stack**. Forever provides a complete online shopping experience with product browsing, cart management, secure authentication, order placement, and online payments.

The project focuses on creating a scalable, responsive, and user-friendly shopping application with a separate backend API and admin management system.

---

## 🚀 Features

### 👤 User Features

* User registration and login
* JWT-based authentication
* Browse all products
* Search products
* Filter products by category and sub-category
* Product details page
* Add products to cart
* Update cart quantity
* Select product sizes
* Place orders
* View order history
* Multiple payment options:

  * Cash on Delivery
  * Stripe Payment
  * Razorpay Payment

---

### 🛠️ Admin Features

* Admin authentication
* Add new products
* Upload multiple product images
* Manage product inventory
* View all orders
* Update order status
* Cloudinary image management

---

## 🧑‍💻 Tech Stack

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* React Router DOM
* Axios
* React Toastify

### Backend

* Node.js
* Express.js
* JWT Authentication
* REST API

### Database

* MongoDB
* Mongoose

### Cloud & Payment

* Cloudinary (Image Storage)
* Stripe Payment Gateway
* Razorpay Payment Gateway

---

## 📂 Project Structure

```
Forever-Ecommerce
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── assets
│   │   └── App.jsx
│
├── admin
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   └── App.jsx
│
└── backend
    ├── controllers
    ├── models
    ├── routes
    ├── middleware
    ├── config
    └── server.js
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/Forever-Ecommerce.git

cd Forever-Ecommerce
```

---

## Backend Setup

Go to backend folder:

```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGODB_URL=your_mongodb_url

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

JWT_SECRET=your_secret_key

STRIPE_SECRET_KEY=your_stripe_secret_key

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Run backend:

```bash
npm run dev
```

---

## Frontend Setup

Go to frontend folder:

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_BACKEND_URL=http://localhost:4000

VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Run frontend:

```bash
npm run dev
```

---

## Admin Setup

Go to admin folder:

```bash
cd admin
npm install
```

Create `.env`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Run:

```bash
npm run dev
```

---

## 📸 Screenshots

(Add your project screenshots here)

* Home Page
* Product Collection
* Product Details
* Cart Page
* Checkout Page
* Admin Dashboard

---

## 🔐 Security Features

* Password encryption
* JWT authentication
* Protected routes
* Secure payment integration
* Environment variable protection

---

## 🌟 Future Improvements

* Product reviews and ratings
* Wishlist functionality
* Coupon system
* Order tracking
* Email notifications
* AI-based product recommendations

---

## 👨‍💻 Author

**Mohammed Sami**

MCA Student | Full Stack Developer

Skills:

* React.js
* Node.js
* Express.js
* MongoDB
* Java
* DSA

---

⭐ If you like this project, consider giving it a star!
