# Forever E-Commerce 🛍️

A premium, full-stack E-Commerce web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This project features a stunning, dynamic storefront for customers and a secure admin panel for store management.

![Forever E-Commerce](https://via.placeholder.com/1200x600.png?text=Forever+E-Commerce+Platform)

## ✨ Features

### 🛒 Frontend (Customer Store)
*   **Premium UI/UX:** Built with React and styled with Tailwind CSS for a modern, responsive, and glassmorphism-inspired design.
*   **Product Exploration:** Browse products, filter by categories, and view detailed product pages.
*   **Shopping Cart:** Add, remove, and update quantities of items in the cart.
*   **Checkout & Payments:** Seamless checkout process with integrated Stripe, Razorpay, and Cash on Delivery (COD) options.
*   **Order Tracking:** Live shipment progress tracking and order history for users.
*   **Mock Testing Mode:** Frontend fallback systems implemented to allow full UI testing (including fake payments and order caching) even when the backend database is disconnected.

### 🛠️ Admin Panel
*   **Secure Authentication:** JWT-based login system for administrators.
*   **Dashboard Management:** Add, edit, and remove products from the catalog.
*   **Order Fulfillment:** View incoming orders, track payment statuses, and update shipment progress (Order Placed -> Shipped -> Out for Delivery -> Delivered).

### ⚙️ Backend API
*   **RESTful Architecture:** Built with Node.js and Express.js.
*   **Database:** MongoDB integration via Mongoose for storing users, products, and orders.
*   **Media Storage:** Cloudinary integration for handling high-quality product image uploads.
*   **Payment Gateways:** Secure server-side processing for Stripe and Razorpay webhooks and sessions.

---

## 🚀 Tech Stack

*   **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, React Toastify
*   **Admin Panel:** React (Vite), Tailwind CSS, Axios
*   **Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, Bcrypt
*   **Integrations:** Stripe API, Razorpay API, Cloudinary

---

## 💻 Getting Started

### Prerequisites
*   Node.js installed on your local machine
*   A MongoDB Atlas account (or local MongoDB running)
*   Cloudinary Account
*   Stripe & Razorpay API Keys (Test mode)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd forever-full-stack
```

### 2. Backend Setup
Navigate to the backend folder and install dependencies:
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=4000
MONGODB_URI=mongodb+srv://<your-username>:<your-password>@cluster.mongodb.net/forever
CLOUDINARY_NAME=<your-cloudinary-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_SECRET_KEY=<your-cloudinary-secret>
JWT_SECRET=your_super_secret_key
ADMIN_EMAIL=admin@forever.com
ADMIN_PASSWORD=admin123
STRIPE_SECRET_KEY=<your-stripe-secret>
RAZORPAY_KEY_ID=<your-razorpay-key>
RAZORPAY_KEY_SECRET=<your-razorpay-secret>
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Navigate to the frontend folder and install dependencies:
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=<your-razorpay-key>
```
Start the frontend server:
```bash
npm run dev
```

### 4. Admin Panel Setup
Navigate to the admin folder and install dependencies:
```bash
cd ../admin
npm install
```
Create a `.env` file in the `admin` directory:
```env
VITE_BACKEND_URL=http://localhost:4000
```
Start the admin server:
```bash
npm run dev
```

---

## 🔒 Default Admin Credentials
To access the Admin Panel during local development:
*   **Email:** `admin@forever.com`
*   **Password:** `admin123`

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
