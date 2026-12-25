# EstateInvest 🏢🏡

An integrated multi-tenant real estate marketplace and financial settlement engine built with **Node.js, Express.js, and MySQL**.

---

## 📌 Project Overview
EstateInvest provides a complete digital platform for property transactions, integrating Buyers, Sellers, Brokers, and Administrators into a unified ecosystem. It features mandatory legal document vetting, RERA broker compliance, credit/loan evaluations (CIBIL), and an automated commission settlement ledger.

For the comprehensive academic documentation, architecture design, and viva guide, refer to:
👉 **[ACADEMIC_PROJECT_REPORT.md](file:///c:/Users/THINKPAD/Desktop/estateinvest/ACADEMIC_PROJECT_REPORT.md)**

---

## 🚀 Key Modules & Capabilities

- **Multi-Role Portals:**
  - 🏠 **Buyer Portal:** Browse verified properties, filter by category/location, submit enquiries, check CIBIL score, and apply for home loans.
  - 📋 **Seller Dashboard:** Post properties (Built/Non-Built, Sale/Rent), upload ownership deeds, floor plans, and site blueprints.
  - 💼 **Broker Dashboard:** Upload identity and RERA regulatory certificates, manage assigned leads, and track brokerage earnings.
  - 🛡️ **Admin Control Center:** Approve/reject property listings with feedback reasons, verify broker KYC, manage loans, and reconcile financial settlements.
- **Security & Integrity:**
  - Stateless JSON Web Token (JWT) authentication.
  - Password encryption using Bcrypt.
  - Dual-tier file uploads (public media vs. confidential private KYC documents).
  - Parameterized MySQL queries preventing SQL injection.

---

## 🛠️ Technology Stack

- **Backend:** Node.js (v18+), Express.js (v5.x)
- **Database:** MySQL 8.0+ (`mysql2` connection driver)
- **Authentication & Security:** JSON Web Tokens (JWT), BcryptJS
- **Media Pipeline:** Multer (MIME type verification & dual-tier storage)
- **Frontend:** Responsive HTML5, CSS3, ES6+ JavaScript

---

## ⚙️ Prerequisites & Setup

### 1. Database Setup
1. Start your local MySQL service (via XAMPP or Windows Service).
2. Create the database `estateinvest`:
   ```sql
   CREATE DATABASE IF NOT EXISTS estateinvest;
   ```
3. Test your database connection and verify active tables:
   ```bash
   node test-db.js
   ```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```
The server will boot on port `5000`:
- **Local Application URL:** [http://localhost:5000](http://localhost:5000)
- **Admin Portal:** [http://localhost:5000/admin.html](http://localhost:5000/admin.html)
- **Buyer Portal:** [http://localhost:5000/buyer.html](http://localhost:5000/buyer.html)
- **Seller Portal:** [http://localhost:5000/seller.html](http://localhost:5000/seller.html)
- **Broker Portal:** [http://localhost:5000/broker.html](http://localhost:5000/broker.html)

---

## 📊 Database Schema Highlights
The relational database comprises 16 normalized (3NF) tables:
- `users`, `admins`, `buyers`, `sellers`, `brokers`
- `properties`, `property_images`, `property_documents`, `broker_documents`
- `enquiries`, `cibil_checks`, `loan_applications`, `loans`
- `payments`, `settlements`, `reports`

---

## 📄 Academic Project Report
The complete Software Requirements Specification (SRS), System Flowcharts, Sequence Diagrams, Mermaid ER Diagrams, Data Dictionary, Test Cases, and 25 Viva Voce Q&As can be found in:
- [ACADEMIC_PROJECT_REPORT.md](file:///c:/Users/THINKPAD/Desktop/estateinvest/ACADEMIC_PROJECT_REPORT.md)
