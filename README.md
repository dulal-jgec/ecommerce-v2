# 🛍️ ShopLy — Full Stack E-Commerce Platform.

ShopLy is a full-stack e-commerce platform where customers can browse products, manage their shopping carts, place orders, and make payments. Sellers can manage their products and orders, while administrators have control over the entire platform.

Built using **React.js, Spring Boot, and MySQL**, the project focuses on understanding how a real-world e-commerce application works — from authentication and role-based access control to payment integration, order management, and cloud deployment.

I built this project as a hands-on learning experience to strengthen my full-stack development skills and understand how frontend and backend systems work together.

**Live Demo:** https://ecommerce-v2-orpin.vercel.app  
**Backend API:** https://ecommerce-v2-backend-g92n.onrender.com

---

## Why this project?

Building an e-commerce application is not just about displaying products and implementing CRUD APIs.

A real shopping platform needs to handle different types of users, product management, shopping carts, order processing, payments, and access control.

In ShopLy, I focused on implementing these core workflows:

- Customers can browse products and complete purchases.
- Sellers can manage their own products and orders.
- Administrators can manage users, sellers, products, and orders.
- JWT authentication protects private APIs.
- Razorpay handles payment integration.
- Cloudinary handles product image uploads.

The goal was to understand the complete flow of an e-commerce application rather than building isolated features.

---

## User Roles

| Role | Responsibilities |
|---|---|
| Customer | Browse products, manage cart, place orders, make payments, track orders |
| Seller | Manage products, upload images, process orders, view analytics |
| Admin | Manage customers, sellers, products, categories, banners, and orders |

Access is controlled through backend authentication and role-based authorization.

---

## Features

The application is divided into three major user experiences.

### 👤 Customer

- User Registration & Login
- JWT Authentication
- Browse Products
- Product Search
- Category Filtering
- Product Details
- Shopping Cart Management
- Checkout
- Address Management
- Razorpay Payment Integration
- Order Placement
- Order History
- Order Tracking
- Cancel Orders
- Profile Management
- Responsive User Interface

### 🛍️ Seller

- Seller Dashboard
- Add New Products
- Edit Product Details
- Delete Products
- Upload Product Images
- Manage Customer Orders
- Update Order Status
- View Order Details
- Analytics Overview

### 👨‍💼 Admin

- Admin Dashboard
- User Management
- Seller Management
- Product Management
- Category Management
- Banner Management
- Order Management
- Revenue Overview
- Reports

---

## Architecture

ShopLy follows a client-server architecture. The React frontend communicates with the Spring Boot backend through REST APIs.

```mermaid
flowchart TB
    Browser["Customer / Seller / Admin"]
    Frontend["React.js Frontend - Vercel"]

    subgraph Backend["Spring Boot Backend - Render"]
        API["REST API"]
        Security["Spring Security + JWT"]
        Controller["Controller Layer"]
        Service["Service Layer"]
        Repository["Repository Layer"]
    end

    DB[("MySQL - Railway")]
    Cloud["Cloudinary - Image Storage"]
    Payment["Razorpay - Payment Gateway"]

    Browser --> Frontend
    Frontend --> API
    API --> Security
    Security --> Controller
    Controller --> Service
    Service --> Repository
    Repository --> DB

    Service --> Cloud
    Service --> Payment
```

### Application Flow

1. Users interact with the React frontend.
2. Axios sends HTTP requests to the Spring Boot REST APIs.
3. Spring Security validates JWT authentication.
4. Controllers receive requests and delegate business logic to services.
5. Services communicate with repositories.
6. Spring Data JPA and Hibernate handle database operations.
7. External integrations handle image uploads and payments.

---

## Authentication & Authorization

ShopLy uses JWT-based authentication with Spring Security.

The application supports three roles:

- `CUSTOMER`
- `SELLER`
- `ADMIN`

Role-based access control ensures that users can access only the resources and operations permitted by their roles.

For example:

- Customers can manage their own shopping activities.
- Sellers can manage their products and orders.
- Admins can access platform-level management features.

Authentication and authorization are enforced at the backend level rather than relying only on frontend restrictions.

---

## Important Modules

The application is organized into independent functional modules.

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, and JWT authentication |
| Product Management | Product creation, updates, and deletion |
| Category Management | Product categorization |
| Cart | Shopping cart operations |
| Checkout | Checkout workflow |
| Payments | Razorpay payment integration |
| Orders | Order placement and management |
| Reviews | Product review functionality |
| Seller Dashboard | Seller operations and analytics |
| Admin Dashboard | Platform administration |
| Banner Management | Promotional banner management |

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Redux Toolkit
- Axios
- Tailwind CSS
- Lucide React

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs

### Database
- MySQL

### Cloud & Deployment
- Vercel — Frontend Hosting
- Render — Backend Hosting
- Railway — Database Hosting
- Cloudinary — Image Storage

### Payment Gateway
- Razorpay

---

## Key Technical Highlights

Some of the important concepts and technologies implemented in this project:

| Concept | Implementation |
|---|---|
| Full-Stack Architecture | React frontend integrated with Spring Boot backend |
| RESTful APIs | API-based communication between frontend and backend |
| Authentication | JWT-based authentication |
| Authorization | Role-Based Access Control |
| Database Integration | MySQL with Spring Data JPA and Hibernate |
| State Management | Redux Toolkit |
| API Communication | Axios |
| Image Management | Cloudinary integration |
| Payment Processing | Razorpay integration |
| Deployment | Vercel, Render, and Railway |
| Responsive Design | Tailwind CSS |

---

## Deployment

The application is deployed using cloud platforms.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Railway |
| Image Storage | Cloudinary |
| Payment Gateway | Razorpay |

**Live Application:**  
https://ecommerce-v2-orpin.vercel.app

**Backend API:**  
https://ecommerce-v2-backend-g92n.onrender.com

---

## Run Locally

### Requirements

- Java
- Maven
- Node.js
- MySQL
- npm

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd ShopLy
```

### 2. Start the Backend

Configure your database and required environment variables.

```bash
mvn clean install
mvn spring-boot:run
```

### 3. Start the Frontend

Open another terminal.

```bash
cd frontend
npm install
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

---

## Environment Variables

The backend requires the following environment variables:

```env
SPRING_DATASOURCE_URL=
SPRING_DATASOURCE_USERNAME=
SPRING_DATASOURCE_PASSWORD=

JWT_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Never commit actual credentials, API keys, or secrets to GitHub.

---

## What I Am Working On

ShopLy is an actively evolving learning project. I am continuously improving its functionality, code quality, and user experience.

### Planned Improvements

- Wishlist Functionality
- Coupons & Discounts
- Product Recommendations
- Email Notifications
- Advanced Analytics Dashboard
- Notification System
- Performance Optimization
- Improved Mobile Experience
- UI Animations
- Unit & Integration Testing
- Additional Security Improvements

---

## What I Learned

Working on ShopLy helped me understand how different parts of a full-stack application work together.

Some of the key areas I explored:

- Building REST APIs using Spring Boot.
- Implementing JWT authentication with Spring Security.
- Managing different user roles.
- Integrating React with Spring Boot.
- Managing application state using Redux Toolkit.
- Working with relational databases using Spring Data JPA.
- Integrating third-party services like Razorpay and Cloudinary.
- Deploying frontend and backend applications independently.

This project is part of my continuous learning journey as a Java and Full-Stack Developer.

---

## Project Status

🚧 **Actively Under Development**

New features, refactoring, performance improvements, and UI enhancements are being added continuously.

---

## Author

**SK Dulal Islam**

Java / Full-Stack Developer  
B.Tech in Information Technology (2027)  
Jalpaiguri Government Engineering College

- **GitHub:** https://github.com/dulal-jgec
- **LinkedIn:** https://www.linkedin.com/in/sk-dulal-islam-4b02542b2

---

⭐ If you find this project interesting, consider giving it a star!
