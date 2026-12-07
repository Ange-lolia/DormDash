<h1 align="center">DormDash</h1>

<p align="center">
  <strong>Campus dining, made by students, for students.</strong>
</p>

<p align="center">
  A full-stack food ordering and delivery platform designed for university communities.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Stripe-635BFF?logo=stripe&logoColor=white" alt="Stripe" />
</p>

![DormDash homepage](screenshots/home.png)

## Overview

DormDash is a campus-focused food ordering and delivery web application that connects students with meals prepared by fellow students. It was designed to make campus dining more convenient, accessible, and diverse while creating a platform for student-led food businesses.

Students can discover meals across different cuisines, add food to their carts, place orders, choose a payment method, and follow the progress of their deliveries.

The application consists of three components: a customer-facing storefront, an administration dashboard, and a shared backend REST API.

## Features

### Customer storefront

- Browse food listings and filter meals by category, including African and Nepali cuisine, salads, desserts, sandwiches, vegetarian dishes, pasta, and noodles.
- View food images, descriptions, and prices.
- Create an account, sign in, and sign out.
- Add or remove items and manage shopping cart quantities.
- View cart totals, delivery fees, and order costs.
- Retrieve saved cart contents after signing in.
- Enter delivery information and place orders.
- Choose Stripe Checkout or cash on delivery.
- View order history and delivery status.

### Administration dashboard

- Add menu items with images, descriptions, prices, and categories.
- View and remove existing food listings.
- View customer orders and delivery information.
- Update order status from Food Processing to Out for delivery and Delivered.

### Backend services

- REST API for users, food listings, carts, and orders.
- JWT-based customer authentication and bcrypt password hashing.
- MongoDB data storage using Mongoose.
- Food image uploads and serving through Multer and Express.
- Stripe Checkout integration and cash-on-delivery order processing.

## Application screenshots

### Menu exploration

![Explore the DormDash menu](screenshots/menu.png)

| African cuisine | Salads |
| :---: | :---: |
| ![African dishes](screenshots/african-menu.png) | ![Salad dishes](screenshots/salad-menu.png) |

### Shopping cart and account registration

| Shopping cart | Sign-up interface |
| :---: | :---: |
| ![Shopping cart](screenshots/cart.png) | ![Account registration](screenshots/signup.png) |

### Mobile app showcase

![Mobile app promotional section](screenshots/app-download.png)

## Technology stack

| Layer | Technologies |
| --- | --- |
| Customer frontend | React, Vite, JavaScript, CSS |
| Admin frontend | React, Vite, JavaScript, CSS |
| Routing and state | React Router, React Context API |
| API communication | Axios, REST API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt, Validator |
| Payments | Stripe Checkout, cash on delivery |
| File uploads | Multer, local file storage |
| Notifications | React Toastify |
| Development tools | npm, Nodemon, ESLint, Git, GitHub |

## System architecture

```mermaid
flowchart TD
    A[Customer storefront - React + Vite] -->|REST API| C[Backend - Node.js + Express]
    B[Admin dashboard - React + Vite] -->|REST API| C
    C --> D[(MongoDB)]
    C --> E[Stripe Checkout]
    C --> F[Food image storage]
    style A fill:#FF7625,color:#fff,stroke:#D95B14
    style B fill:#FF7625,color:#fff,stroke:#D95B14
    style C fill:#455A84,color:#fff,stroke:#34456A
    style D fill:#368657,color:#fff,stroke:#24643F
    style E fill:#635BFF,color:#fff,stroke:#5149D9
    style F fill:#626A75,color:#fff,stroke:#48515C
```

Both React applications communicate with the same Express backend. MongoDB stores user, menu, cart, and order data. Stripe handles online checkout sessions, while food images are stored locally and served through the backend.

## Project structure

```text
DormDash/
├── frontend/           # Customer storefront
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── Context/
│       └── pages/
├── admin/              # Administration dashboard
│   └── src/
│       ├── assets/
│       ├── components/
│       └── pages/
├── backend/            # REST API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
├── screenshots/       # Application previews
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites

- Node.js 22 LTS and npm
- Git
- A MongoDB database (local or MongoDB Atlas)
- A Stripe account with a test secret key

### 1. Clone the repository

```bash
git clone https://github.com/Ange-lolia/DormDash.git
cd DormDash
```

### 2. Install dependencies

From the root of the project:

```bash
cd backend
npm install
cd ../frontend
npm install
cd ../admin
npm install
cd ..
```

### 3. Configure the backend

Create a `.env` file inside the `backend` folder with your own values:

```env
PORT=4000
JWT_SECRET=your_random_jwt_secret
STRIPE_SECRET_KEY=your_stripe_test_secret_key
```

Configure your MongoDB connection in `backend/config/db.js`. Use your own database credentials and keep them out of version control.

### 4. Run the application

Open three separate terminals from the DormDash root directory.

**Terminal 1 — Backend**

```bash
cd backend
npm run server
```

**Terminal 2 — Customer frontend**

```bash
cd frontend
npm run dev
```

**Terminal 3 — Admin dashboard**

```bash
cd admin
npm run dev
```

| Service | Local address |
| --- | --- |
| Customer storefront | http://localhost:5173 |
| Administration dashboard | http://localhost:5174/add |
| Backend API | http://localhost:4000 |

Use the admin dashboard to add food items to the database, then open the customer storefront to browse the menu and try the ordering flow.

## API reference

Base URL: `http://localhost:4000`

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/user/register` | Register a customer |
| POST | `/api/user/login` | Sign in |
| GET | `/api/food/list` | Retrieve food listings |
| POST | `/api/food/add` | Add a food item |
| POST | `/api/food/remove` | Remove a food item |
| POST | `/api/cart/get` | Retrieve the customer's cart |
| POST | `/api/cart/add` | Add an item to the cart |
| POST | `/api/cart/remove` | Remove an item from the cart |
| POST | `/api/order/place` | Create a Stripe checkout session |
| POST | `/api/order/placecod` | Place a cash-on-delivery order |
| POST | `/api/order/verify` | Process the payment result |
| POST | `/api/order/userorders` | Retrieve customer orders |
| GET | `/api/order/list` | List orders for the admin dashboard |
| POST | `/api/order/status` | Update order status |

Customer cart and order routes that require authentication use a JWT in the `token` request header.

## Future enhancements

- Dedicated student-vendor accounts and individual storefronts.
- Campus-specific delivery locations and pickup options.
- Food search and promotional discounts.
- Dedicated iOS and Android applications.
- More detailed order tracking and notifications.

---

<p align="center">
  <strong>DormDash — Bringing campus dining closer to home.</strong>
</p>
