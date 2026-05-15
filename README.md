# 🛍️ CNR Shopping Mall - MERN Stack Project
## Vissannapeta, Andhra Pradesh

A full-stack e-commerce web application built with MongoDB, Express.js, React.js, and Node.js.

---

## 📋 FEATURES

- 🏠 Home page with hero banner and featured products
- 🛒 Product listing with search and category filter
- 📦 Product detail page
- 🛍️ Shopping cart with quantity management
- 👤 User registration & login (JWT Auth)
- ✅ Checkout with Cash on Delivery
- 📋 My Orders page with status tracking
- ⚙️ Admin Dashboard - manage products, orders, categories

---

## 💻 STEP-BY-STEP SETUP ON YOUR LAPTOP

### STEP 1 — Install Required Software

**1A. Install Node.js**
- Go to: https://nodejs.org
- Download the LTS version (e.g. v20.x)
- Run the installer → click Next → Finish
- Verify: Open Command Prompt and type:
  ```
  node -v
  npm -v
  ```
  You should see version numbers like v20.x.x

**1B. Install MongoDB Community Edition**
- Go to: https://www.mongodb.com/try/download/community
- Select: Windows → MSI → Download
- Run the installer → choose "Complete" setup
- ✅ Make sure "Install MongoDB as a Service" is checked
- After install, MongoDB runs automatically in background
- Verify: Open Command Prompt and type:
  ```
  mongod --version
  ```

**1C. Install VS Code (optional but recommended)**
- Go to: https://code.visualstudio.com
- Download and install

---

### STEP 2 — Download & Setup the Project

**2A. Create project folder**
```
Open Command Prompt (press Windows key, type "cmd", press Enter)
```

**2B. Copy the project files**
Copy the `cnr-shopping-mall` folder to your Desktop or Documents.

Your folder structure should look like:
```
cnr-shopping-mall/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── seeder.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    └── package.json
```

---

### STEP 3 — Install Backend Dependencies

Open Command Prompt and run these commands one by one:

```bash
cd Desktop\cnr-shopping-mall\backend
npm install
```

Wait for installation to complete (may take 1-2 minutes).

---

### STEP 4 — Install Frontend Dependencies

In the same Command Prompt (or open a new one):

```bash
cd Desktop\cnr-shopping-mall\frontend
npm install
```

Wait for installation to complete (may take 2-3 minutes).

---

### STEP 5 — Seed the Database with Sample Data

Go back to the backend folder:

```bash
cd Desktop\cnr-shopping-mall\backend
node seeder.js
```

You should see:
```
✅ MongoDB Connected
✅ Admin created: admin@cnrmall.com / admin123
✅ Categories created
✅ Products created
🚀 Seed complete!
```

---

### STEP 6 — Start the Backend Server

In Command Prompt (backend folder):

```bash
cd Desktop\cnr-shopping-mall\backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected
```

**Keep this window open!**

---

### STEP 7 — Start the Frontend (React)

Open a **NEW** Command Prompt window:

```bash
cd Desktop\cnr-shopping-mall\frontend
npm start
```

After 30-60 seconds, your browser will automatically open:
**http://localhost:3000**

🎉 **Your CNR Shopping Mall is now running!**

---

## 🔐 LOGIN CREDENTIALS

**Admin Account:**
- Email: admin@cnrmall.com
- Password: admin123
- Access: /admin for dashboard

**Customer:** Register a new account from the website

---

## 🌐 PAGES & URLS

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| Products | http://localhost:3000/products |
| Cart | http://localhost:3000/cart |
| Login | http://localhost:3000/login |
| Register | http://localhost:3000/register |
| My Orders | http://localhost:3000/my-orders |
| Admin Dashboard | http://localhost:3000/admin |
| API Base | http://localhost:5000 |

---

## 📡 API ENDPOINTS

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get all products |
| GET | /api/products/featured | Get featured products |
| POST | /api/products | Add product (Admin) |
| DELETE | /api/products/:id | Delete product (Admin) |
| GET | /api/categories | Get all categories |
| POST | /api/categories | Add category (Admin) |
| POST | /api/orders | Place order |
| GET | /api/orders/myorders | My orders |
| GET | /api/orders | All orders (Admin) |
| PUT | /api/orders/:id/status | Update order status (Admin) |

---

## 🛠️ HOW TO STOP THE SERVERS

Press `Ctrl + C` in each Command Prompt window.

## 🔄 HOW TO START AGAIN NEXT TIME

1. Start backend: `cd backend → npm run dev`
2. Start frontend: `cd frontend → npm start`

(MongoDB starts automatically as a Windows Service)

---

## 📱 TECH STACK

| Layer | Technology |
|-------|-----------|
| Database | MongoDB |
| Backend | Express.js + Node.js |
| Frontend | React.js |
| Auth | JWT (JSON Web Tokens) |
| Styling | Custom CSS |
| State | React Context API |
| HTTP | Axios |

---

*Built for CNR Shopping Mall, Vissannapeta, AP — 2024*
