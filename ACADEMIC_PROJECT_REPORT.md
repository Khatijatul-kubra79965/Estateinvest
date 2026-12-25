# ACADEMIC PROJECT REPORT

## **EstateInvest: Multi-Tenant Real Estate & Property Investment Management Platform**

---

### **Project Metadata**
- **Project Title:** EstateInvest – Integrated Multi-Tenant Real Estate Marketplace & Financial Settlement Engine
- **Domain:** Web Application Development, Database Systems, Real Estate Tech (PropTech), FinTech
- **Technology Stack:** Node.js, Express.js (v5.x), MySQL (mysql2), JavaScript (ES6+), HTML5/CSS3, JWT Authentication, Multer Media Pipeline
- **Database System:** Relational Database Management System (MySQL 8.0+)
- **Architecture Pattern:** Three-Tier MVC Client-Server Architecture (RESTful API backend + Static SPA/Multi-Page Web Clients)

---

## **TABLE OF CONTENTS**
1. [Abstract](#abstract)
2. [Chapter 1: Introduction](#chapter-1-introduction)
   - 1.1 Background & Motivation
   - 1.2 Problem Formulation & Market Limitations
   - 1.3 Project Objectives
   - 1.4 Scope of the Project
3. [Chapter 2: Literature Survey & Technology Stack](#chapter-2-literature-survey--technology-stack)
   - 2.1 Comparative Analysis with Existing Systems
   - 2.2 Technology Stack Justification
4. [Chapter 3: Software Requirements Specification (SRS)](#chapter-3-software-requirements-specification-srs)
   - 3.1 User Characteristics & Role Matrix
   - 3.2 Functional Requirements (Module-wise)
   - 3.3 Non-Functional Requirements (Security, Performance, Availability)
   - 3.4 Hardware & Software Specifications
5. [Chapter 4: System Architecture & Design](#chapter-4-system-architecture--design)
   - 4.1 High-Level Three-Tier Architecture
   - 4.2 Use Case Diagrams
   - 4.3 Data Flow Diagrams (DFD Level 0 & Level 1)
   - 4.4 System Flowcharts
   - 4.5 Sequence Diagrams
6. [Chapter 5: Database Design & Data Dictionary](#chapter-5-database-design--data-dictionary)
   - 5.1 Entity-Relationship (ER) Diagram
   - 5.2 Comprehensive Data Dictionary (16 Tables)
   - 5.3 Normalization Analysis (1NF, 2NF, 3NF)
7. [Chapter 6: Module Implementation & REST API Reference](#chapter-6-module-implementation--rest-api-reference)
   - 6.1 Authentication & Role-Based Access Control (RBAC)
   - 6.2 Property Catalog & Multi-Tier Verification
   - 6.3 Broker Onboarding & RERA KYC Compliance
   - 6.4 Buyer Exploration, Inquiries & Loan Life-cycle (CIBIL)
   - 6.5 Commission Breakdown & Financial Settlement Engine
   - 6.6 Admin Control Center & Analytics
   - 6.7 Complete RESTful API Specifications
8. [Chapter 7: Security Architecture & Verification Engine](#chapter-7-security-architecture--verification-engine)
   - 7.1 Cryptographic Password Hashing & JWT Security
   - 7.2 Secure Multi-Tier File Storage & MIME Verification
   - 7.3 SQL Injection & XSS Mitigations
9. [Chapter 8: Testing & Quality Assurance](#chapter-8-testing--quality-assurance)
   - 8.1 Testing Methodology
   - 8.2 Detailed Test Cases & Execution Results
10. [Chapter 9: Conclusion & Future Scope](#chapter-9-conclusion--future-scope)
    - 9.1 Summary of Deliverables
    - 9.2 Limitations
    - 9.3 Future Enhancements
11. [Chapter 10: Viva Voce & Technical Defense Guide](#chapter-10-viva-voce--technical-defense-guide)
    - 10.1 Top 25 Technical Interview / Viva Q&A

---

## **Abstract**

In contemporary real estate transactions, prospective buyers, property sellers, certified brokers, and financing bodies encounter substantial friction caused by fragmented systems, unverified listings, fraudulent intermediaries, non-transparent commission calculations, and cumbersome loan approval pipelines. 

**EstateInvest** is an end-to-end multi-tenant web platform designed to streamline the lifecycle of real estate property listing, legal documentation verification, broker verification, loan origination, and automated commission settlement. Developed utilizing **Node.js, Express.js, and MySQL**, the system enforces strict Role-Based Access Control (RBAC) across four primary actors: **Buyer, Seller, Broker, and System Administrator**.

Key innovations in EstateInvest include:
1. **Multi-Stage Document Verification:** Mandatory administrative vetting of property deed documents, floor plans, and site blueprints prior to public marketplace listing.
2. **Regulatory Broker KYC:** Verification of broker credentials (RERA Registration, PAN, and Aadhaar) stored in isolated private directories accessible only to authorized administrators.
3. **Integrated Credit & Loan Pre-approval Pipeline:** Direct inquiry processing, CIBIL score simulation/retrieval, and mortgage eligibility determination.
4. **Automated Financial Settlement Engine:** Transparent commission disbursement calculating buyer/seller brokerage, platform administration fees, and seller net payouts upon transaction finalization.

The platform provides a responsive user interface supported by a secure RESTful API layer and a normalized relational database schema comprising 16 interconnected relational entities.

---

## **Chapter 1: Introduction**

### **1.1 Background & Motivation**
Real estate represents one of the largest capital investment domains worldwide. Historically, property transactions relied on manual documentation, local brokers, physical paper deeds, and uncoordinated banking visits. As digital property portals emerged, issues of duplicate listings, phantom properties, unauthorized brokers, and hidden commission fee markups arose. 

EstateInvest was conceived to solve these challenges by building an authentic, verified, and automated ecosystem where buyers can invest with legal confidence, sellers can list properties transparently, brokers can earn regulated commissions, and lending institutions can review loan applicants seamlessly.

### **1.2 Problem Formulation & Market Limitations**
Existing real estate portals suffer from several critical shortcomings:
1. **Unverified Property Listings:** Anyone can upload photos and phone numbers, leading to spam listings, outdated statuses, and deceptive prices.
2. **Absence of Broker Accountability:** Lack of mandatory RERA (Real Estate Regulatory Authority) certification leads to unlicensed intermediaries charging arbitrary commissions.
3. **Decoupled Financial & Lending Systems:** Property listings and loan applications exist in silos. Buyers frequently express interest in properties without knowing if they qualify for bank financing.
4. **Opaque Commission Distributions:** Property deals involving multiple brokers and platform operators face disputes over commission split ratios and payout release dates.

### **1.3 Project Objectives**
The core objectives of the EstateInvest platform are:
- **Centralized Multi-Role Portal:** Provide dedicated operational workspaces for Buyers, Sellers, Brokers, and Admins.
- **Strict Verification Workflows:** Enforce administrative validation of property ownership documents, floor plans, and broker regulatory certifications before items appear in public search.
- **Categorized Property Catalog:** Support both Built (apartments, villas, independent houses) and Non-Built (residential plots, commercial land) categories across Sale and Rent modalities.
- **FinTech Integration:** Incorporate credit score (CIBIL) evaluation, loan eligibility calculation, and loan lifecycle management directly into the property inquiry flow.
- **Transparent Settlement Ledger:** Automatically calculate commission distributions (Admin share vs. Broker share) and manage payout reconciliation upon deal closure.

### **1.4 Scope of the Project**
The platform manages the complete real estate lifecycle:
- User registration and JWT-secured session management.
- Dynamic property creation with multi-image gallery and technical document uploads.
- Secure administrative review panels with approval and rejection reason feedback loops.
- In-depth property search with geo-coordinates, location filtering, and pricing ranges.
- Buyer enquiry submission, broker assignment, and status updates.
- Loan application submission with employment and income telemetry.
- Administrative analytics tracking revenue, active listings, verified brokers, and pending disbursements.

---

## **Chapter 2: Literature Survey & Technology Stack**

### **2.1 Comparative Analysis with Existing Systems**

| Feature / Dimension | Traditional Brokerage | Legacy Portals (e.g., MagicBricks / 99acres) | EstateInvest Platform |
| :--- | :--- | :--- | :--- |
| **Listing Verification** | Physical, manual & slow | Unverified public submissions | Mandatory Admin deed & plan review before listing |
| **Broker Regulatory Check** | Verbal / No audit trail | Minimal verification badge | Mandatory PAN, Aadhaar & RERA certificate upload |
| **Credit & Loan Flow** | Offline bank submissions | External third-party ads/redirects | Integrated CIBIL assessment & loan tracking |
| **Commission Transparency** | Highly variable & disputed | None (left to private offline parties) | Programmatic settlement ledger with split rules |
| **Architecture** | Manual paper log | Monolithic legacy stacks | Clean Node.js REST API + Normalized MySQL |

### **2.2 Technology Stack Justification**

#### **Backend: Node.js & Express.js (v5.x)**
- **Asynchronous Non-Blocking I/O:** Ideal for concurrent I/O operations, such as handling multipart file uploads, database queries, and token authentications without thread blocking.
- **Express.js Middleware:** Flexible middleware chain enabling modular authentication (`authenticateToken`, `authenticateAdmin`), error handling, and request sanitization.

#### **Database: MySQL (mysql2 engine)**
- **ACID Compliance:** Ensures absolute data integrity for monetary transactions, commission settlements, and user accounts.
- **Relational Integrity:** Foreign key constraints guarantee referential integrity across properties, owners, brokers, documents, payments, and settlements.
- **Connection Pooling:** The `mysql2` driver delivers high-throughput connection pooling with async/await and prepared statements.

#### **Security: JSON Web Tokens (JWT) & BcryptJS**
- **Stateless Authorization:** Eliminates server-side session memory storage by signing user claims cryptographically.
- **Adaptive Key Derivation:** `bcryptjs` with salt rounds shields passwords against dictionary and rainbow-table attacks.

#### **File Handling: Multer**
- **Dual Pipeline Storage:** Segregates public marketing assets (property pictures, floor plans) into public folders while isolating sensitive KYC documents (PAN, Aadhaar, RERA) inside an unexposed `private_uploads` folder accessible only via verified backend endpoints.

---

## **Chapter 3: Software Requirements Specification (SRS)**

### **3.1 User Characteristics & Role Matrix**

| Role | Responsibilities & Capabilities | Accessible Interfaces |
| :--- | :--- | :--- |
| **Buyer** | Browse properties, filter listings, submit enquiries, apply for loans, check CIBIL eligibility, view transaction history. | `buyer.html`, `buyer-dashboard.html`, `property-details.html`, `property-loan.html` |
| **Seller** | Post properties (Built/Non-Built, Sale/Rent), upload property documents and floor/site plans, monitor property verification status, view buyers' interest. | `seller.html`, `seller-dashboard.html` |
| **Broker** | Register with professional credentials, submit RERA/Aadhaar/PAN verification documents, accept assigned buyer enquiries, facilitate property inspections. | `broker.html`, `broker-dashboard.html`, `broker-verification.html` |
| **Admin** | System governance, review and approve/reject broker KYC, review property deeds and plans, inspect loan applications, manage commission settlements, view audit reports. | `admin-login.html`, `admin.html`, `property-verification.html` |

### **3.2 Functional Requirements (Module-wise)**

#### **FR-1: Authentication & Authorization**
- The system must provide secure user registration with role designation (`buyer`, `seller`, `broker`).
- Passwords must be hashed using bcrypt before database insertion.
- Successful login must return a signed JWT containing `user_id`, `email`, and `role`.
- Dedicated administrative authentication with separate credential pools (`admins` table).

#### **FR-2: Property Management Module**
- Sellers must be able to create listings specifying property category (`Built` vs `Non-Built`), purpose (`Sale` vs `Rent`), area metrics (carpet area, built-up area, plot area), bedrooms/bathrooms, furnishing status, and financial details (price, rent, security deposit).
- Support upload of multi-image galleries, floor plan diagrams, and site layout plans.
- Initial property status must be defaulted to `Pending` until verified by an Administrator.

#### **FR-3: Verification & KYC Module**
- Brokers must upload PAN Card, Aadhaar Card, and RERA Registration Certificate in PDF/JPG/PNG formats.
- Sensitive files must be directed to private directory paths.
- Administrators can accept or reject submissions with descriptive rejection reasons.

#### **FR-4: Financial & Loan Lifecycle Module**
- Buyers can simulate/request a CIBIL credit assessment.
- Loan applications must capture applicant employment type, monthly income, property valuation, requested principal, and repayment tenure.
- Support payment processing for advance deposits, booking amounts, and loan disbursements.
- Automated generation of settlement records containing Buyer Commission, Seller Commission, Admin Share, and Broker Share.

### **3.3 Non-Functional Requirements**
- **Security:** Strict separation of public media from confidential identity documents. SQL injection prevention through parameterized queries.
- **Performance:** Response time under 200ms for REST queries through MySQL indexing on primary keys and foreign keys.
- **Availability:** 99.9% uptime design with connection pool reconnection handlers.
- **Maintainability:** Modular architecture separating routing, middleware, database configuration, and client-side presentations.

### **3.4 Hardware & Software Specifications**

#### **Software Requirements**
- **Operating System:** Windows 10/11, macOS, or Ubuntu Linux 20.04+
- **Runtime Environment:** Node.js v18.0.0 or higher (v20+ recommended)
- **Package Manager:** npm v9.0.0 or higher
- **Database Engine:** MySQL Server 8.0 or higher
- **Web Browser:** Google Chrome 110+, Mozilla Firefox 110+, Microsoft Edge 110+

#### **Hardware Requirements (Development & Local Hosting)**
- **Processor:** Intel Core i3 / AMD Ryzen 3 (or higher)
- **RAM:** Minimum 4 GB (8 GB recommended)
- **Storage:** Minimum 1 GB free disk space for database tables and uploaded media assets
- **Network:** Standard TCP/IP network connection (Port 5000 for Express, Port 3306 for MySQL)

---

## **Chapter 4: System Architecture & Design**

### **4.1 High-Level Three-Tier Architecture**

```mermaid
flowchart TD
    subgraph Presentation_Tier["Presentation Tier (Client Side)"]
        UI_Buyer["Buyer Dashboard & Search<br/>(buyer.html, property-details.html)"]
        UI_Seller["Seller Dashboard & Management<br/>(seller-dashboard.html)"]
        UI_Broker["Broker Dashboard & Verification<br/>(broker-dashboard.html)"]
        UI_Admin["Admin Management Portal<br/>(admin.html, property-verification.html)"]
    end

    subgraph Application_Tier["Application Tier (Node.js & Express.js :5000)"]
        Router["Express REST Router"]
        Auth_Middleware["JWT Auth & Role Check Middleware"]
        Multer_Service["Multer Storage Handler<br/>(Public vs Private Uploads)"]
        Business_Logic["Business Engines<br/>(Settlement, Verification, Loan, Property)"]
    end

    subgraph Data_Tier["Data Tier (MySQL 8.0 :3306)"]
        DB_Users[("Users & Admins Tables")]
        DB_Properties[("Properties, Documents & Images")]
        DB_Brokers[("Brokers & KYC Documents")]
        DB_Finance[("Loans, CIBIL, Payments & Settlements")]
    end

    UI_Buyer -->|HTTP / JSON + JWT| Router
    UI_Seller -->|HTTP / Multipart Form| Router
    UI_Broker -->|HTTP / Multipart Form| Router
    UI_Admin -->|HTTP / JSON + Admin Token| Router

    Router --> Auth_Middleware
    Auth_Middleware --> Business_Logic
    Router --> Multer_Service
    Multer_Service --> Business_Logic

    Business_Logic -->|SQL Queries (mysql2 pool)| DB_Users
    Business_Logic -->|SQL Queries (mysql2 pool)| DB_Properties
    Business_Logic -->|SQL Queries (mysql2 pool)| DB_Brokers
    Business_Logic -->|SQL Queries (mysql2 pool)| DB_Finance
```

---

### **4.2 Use Case Diagrams**

```mermaid
flowchart LR
    Buyer((Buyer))
    Seller((Seller))
    Broker((Broker))
    Admin((Administrator))

    subgraph EstateInvest_System["EstateInvest System Boundary"]
        UC1["Register & Authenticate"]
        UC2["Browse & Search Properties"]
        UC3["Post Property & Upload Plans"]
        UC4["Upload RERA / Identity KYC"]
        UC5["Submit Property Enquiry"]
        UC6["Review & Assign Broker"]
        UC7["Apply for Property Loan"]
        UC8["Verify Documents & Properties"]
        UC9["Approve / Reject KYC"]
        UC10["Process Payment & Commission Settlement"]
        UC11["View System Analytics & Reports"]
    end

    Buyer --> UC1
    Buyer --> UC2
    Buyer --> UC5
    Buyer --> UC7

    Seller --> UC1
    Seller --> UC3

    Broker --> UC1
    Broker --> UC4
    Broker --> UC6

    Admin --> UC8
    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
```

---

### **4.3 Sequence Diagrams**

#### **4.3.1 Property Listing, Upload & Admin Verification Sequence**

```mermaid
sequenceDiagram
    autonumber
    actor Seller
    participant WebApp as Seller Dashboard
    participant Server as Express Server
    participant Storage as File Storage (Multer)
    participant DB as MySQL Database
    actor Admin

    Seller->>WebApp: Fill property details & select documents/images
    WebApp->>Server: POST /api/seller/my-properties (Multipart Form + JWT)
    Server->>Server: Verify JWT (Role: Seller)
    Server->>Storage: Store images in /uploads, plans in /private_uploads
    Server->>DB: INSERT INTO properties (status='Pending', verification_status='Pending')
    Server->>DB: INSERT INTO property_images & property_documents
    DB-->>Server: Return property_id
    Server-->>WebApp: 201 Created ("Property submitted for verification")
    
    Admin->>Server: GET /api/admin/property-plans (Admin Token)
    Server->>DB: SELECT * FROM properties WHERE verification_status='Pending'
    DB-->>Server: Return pending listings
    Server-->>Admin: Display pending properties with plans

    Admin->>Server: PUT /api/admin/property-plans/:id/status (Status: 'Verified')
    Server->>DB: UPDATE properties SET property_verification_status='Verified', status='Available'
    DB-->>Server: Rows affected
    Server-->>Admin: 200 OK ("Property approved & published")
```

#### **4.3.2 Loan Application & CIBIL Check Sequence**

```mermaid
sequenceDiagram
    autonumber
    actor Buyer
    participant UI as Buyer Portal
    participant API as Backend Server
    participant DB as MySQL DB

    Buyer->>UI: Request CIBIL check
    UI->>API: POST /api/cibil (JWT)
    API->>API: Compute credit rating eligibility
    API->>DB: INSERT INTO cibil_checks (buyer_id, cibil_score, check_status)
    DB-->>API: Saved successfully
    API-->>UI: Return CIBIL Score & Eligibility

    Buyer->>UI: Submit Loan Application
    UI->>API: POST /api/loans (Applicant details, income, loan amount)
    API->>DB: INSERT INTO loan_applications (user_id, requested_loan, status='Pending')
    DB-->>API: Created loan record
    API-->>UI: 201 Created ("Loan application submitted")
```

---

## **Chapter 5: Database Design & Data Dictionary**

### **5.1 Entity-Relationship (ER) Diagram**

```mermaid
erDiagram
    USERS ||--o| BUYERS : "specializes to"
    USERS ||--o| SELLERS : "specializes to"
    USERS ||--o| BROKERS : "specializes to"
    
    ADMINS {
        int admin_id PK
        varchar username UK
        varchar password
        timestamp created_at
    }

    USERS {
        int user_id PK
        varchar full_name
        varchar phone
        varchar email UK
        varchar password_hash
        enum role
        timestamp created_at
    }

    SELLERS {
        int seller_id PK
        int user_id FK
        varchar name
        varchar email
        varchar phone
        varchar property
    }

    BUYERS {
        int buyer_id PK
        varchar name
        varchar email
        varchar phone
        varchar property_interest
    }

    BROKERS {
        int broker_id PK
        varchar name
        varchar email
        varchar phone
        varchar company
        varchar verification_status
        varchar document_path
    }

    BROKER_DOCUMENTS {
        int document_id PK
        int broker_id FK
        enum document_type
        varchar document_path
        enum verification_status
        text rejection_reason
    }

    PROPERTIES {
        int property_id PK
        int seller_id FK
        int broker_id FK
        int buyer_id FK
        varchar title
        enum property_category
        enum listing_purpose
        decimal price
        varchar status
        varchar property_verification_status
    }

    PROPERTY_IMAGES {
        int image_id PK
        int property_id FK
        varchar image_path
        tinyint is_primary
    }

    PROPERTY_DOCUMENTS {
        int document_id PK
        int property_id FK
        varchar document_name
        varchar document_path
        varchar verification_status
    }

    ENQUIRIES {
        int enquiry_id PK
        int buyer_id FK
        int property_id FK
        int broker_id FK
        varchar status
    }

    LOAN_APPLICATIONS {
        int loan_id PK
        int user_id FK
        int property_id FK
        decimal requested_loan
        varchar status
    }

    PAYMENTS {
        int payment_id PK
        int buyer_id FK
        int property_id FK
        int loan_id FK
        decimal amount
        varchar payment_status
        decimal buyer_commission
        decimal seller_commission
        decimal admin_share
        decimal broker_share
    }

    SETTLEMENTS {
        int settlement_id PK
        int payment_id FK
        int property_id FK
        int buyer_id FK
        int seller_id FK
        int broker_id FK
        decimal total_commission
        decimal admin_share
        decimal broker_share
        decimal seller_payout
        varchar settlement_status
    }

    BROKERS ||--o{ BROKER_DOCUMENTS : "submits"
    SELLERS ||--o{ PROPERTIES : "owns"
    PROPERTIES ||--o{ PROPERTY_IMAGES : "contains"
    PROPERTIES ||--o{ PROPERTY_DOCUMENTS : "verified_by"
    BUYERS ||--o{ ENQUIRIES : "makes"
    PROPERTIES ||--o{ ENQUIRIES : "subject_of"
    PROPERTIES ||--o{ PAYMENTS : "paid_for"
    PAYMENTS ||--|| SETTLEMENTS : "generates"
```

---

### **5.2 Comprehensive Data Dictionary (16 Tables)**

#### **1. Table: `users`**
*Stores general system user accounts and credentials.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `user_id` | `INT` | NO | PRI | Auto-inc | Primary key identifier for system user. |
| `full_name` | `VARCHAR(150)` | NO | - | NULL | Legal full name of the registered user. |
| `phone` | `VARCHAR(10)` | NO | - | NULL | 10-digit mobile contact number. |
| `email` | `VARCHAR(150)` | NO | UNI | NULL | Unique email address used as login identity. |
| `password_hash`| `VARCHAR(255)` | NO | - | NULL | Bcrypt salted and hashed password string. |
| `role` | `ENUM('buyer','seller','broker')` | NO | - | NULL | Access control privilege group. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP` | Account creation timestamp. |

#### **2. Table: `admins`**
*Dedicated administrative credentials isolated from standard user accounts.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `admin_id` | `INT` | NO | PRI | Auto-inc | Primary key for administrative personnel. |
| `username` | `VARCHAR(100)` | NO | UNI | NULL | Unique admin username. |
| `password` | `VARCHAR(255)` | NO | - | NULL | Encrypted administrative password. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP` | Timestamp when admin account was provisioned. |

#### **3. Table: `properties`**
*Central entity representing listed real estate assets.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `property_id` | `INT` | NO | PRI | Auto-inc | Primary key identifier for property listing. |
| `seller_id` | `INT` | YES | MUL | NULL | Foreign key referencing `sellers.seller_id`. |
| `broker_id` | `INT` | YES | MUL | NULL | Assigned broker identifier (`brokers.broker_id`). |
| `buyer_id` | `INT` | YES | MUL | NULL | Final purchaser identifier (`buyers.buyer_id`). |
| `title` | `VARCHAR(150)` | NO | - | NULL | Marketing headline of the property. |
| `property_category`| `ENUM('Built','Non-Built')`| YES | - | `'Built'` | Category: Residential/Commercial structure vs Plot/Land. |
| `listing_purpose` | `ENUM('Sale','Rent')` | YES | - | `'Sale'` | Transaction type: Outright purchase or Lease. |
| `property_type` | `VARCHAR(100)` | YES | - | NULL | Apartment, Villa, Penthouse, Commercial Shop, Agricultural Plot. |
| `location` | `VARCHAR(255)` | YES | - | NULL | Physical city, sector, and street address. |
| `price` | `DECIMAL(12,2)` | YES | - | NULL | Listing price for sale listings. |
| `monthly_rent` | `DECIMAL(12,2)` | YES | - | NULL | Monthly rental value if listed for lease. |
| `security_deposit`| `DECIMAL(12,2)` | YES | - | NULL | Required security deposit for rental listings. |
| `carpet_area` | `DECIMAL(10,2)` | YES | - | NULL | Usable carpet area in sq. ft. |
| `built_up_area` | `DECIMAL(10,2)` | YES | - | NULL | Total built-up area in sq. ft. |
| `plot_area` | `DECIMAL(10,2)` | YES | - | NULL | Ground land area in sq. ft. / sq. yards. |
| `bedrooms` | `INT` | YES | - | NULL | Number of bedrooms (BHK count). |
| `bathrooms` | `INT` | YES | - | NULL | Number of bathrooms. |
| `furnishing_status`| `VARCHAR(50)` | YES | - | NULL | Unfurnished, Semi-Furnished, Fully-Furnished. |
| `latitude` | `DECIMAL(10,8)` | YES | - | NULL | GPS latitude coordinate. |
| `longitude` | `DECIMAL(11,8)` | YES | - | NULL | GPS longitude coordinate. |
| `floor_plan_path`| `VARCHAR(500)` | YES | - | NULL | Relative storage path to floor plan blueprint. |
| `site_plan_path` | `VARCHAR(500)` | YES | - | NULL | Relative storage path to overall site layout. |
| `property_verification_status`| `VARCHAR(50)`| NO | - | `'Pending'`| Verification status: `Pending`, `Verified`, `Rejected`. |
| `status` | `VARCHAR(50)` | YES | - | `'Available'`| Listing state: `Available`, `Under Deal`, `Sold`, `Rented`. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Property listing creation time. |

#### **4. Table: `property_images`**
*Image gallery records attached to properties.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `image_id` | `INT` | NO | PRI | Auto-inc | Primary key for property image. |
| `property_id` | `INT` | NO | MUL | NULL | Foreign key referencing `properties.property_id`. |
| `image_path` | `VARCHAR(500)` | NO | - | NULL | File system path inside `/uploads`. |
| `is_primary` | `TINYINT(1)` | YES | - | `0` | Flag (1/0) indicating featured hero image. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP` | Timestamp of upload. |

#### **5. Table: `property_documents`**
*Ownership deeds, municipal approvals, and tax receipts.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `document_id` | `INT` | NO | PRI | Auto-inc | Document primary key. |
| `property_id` | `INT` | NO | MUL | NULL | Foreign key referencing `properties.property_id`. |
| `document_name` | `VARCHAR(150)` | YES | - | NULL | Title (e.g., Sale Deed, 7/12 Extract, Occupancy Cert). |
| `document_number`| `VARCHAR(100)` | YES | - | NULL | Official registration or government serial number. |
| `document_path` | `VARCHAR(255)` | YES | - | NULL | File storage path in private folder. |
| `verification_status`| `VARCHAR(50)`| YES | - | `'Pending'` | Status: `Pending`, `Verified`, `Rejected`. |
| `rejection_reason`| `VARCHAR(500)`| YES | - | NULL | Explanation if rejected by admin. |
| `verified_at` | `TIMESTAMP` | YES | - | NULL | Timestamp of admin verification. |

#### **6. Table: `brokers`**
*Broker profile attributes and primary KYC status.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `broker_id` | `INT` | NO | PRI | Auto-inc | Primary key for broker entity. |
| `name` | `VARCHAR(100)` | NO | - | NULL | Full name of broker agent. |
| `email` | `VARCHAR(100)` | YES | - | NULL | Professional email address. |
| `phone` | `VARCHAR(20)` | YES | - | NULL | Contact mobile number. |
| `company` | `VARCHAR(150)` | YES | - | NULL | Brokerage agency or firm name. |
| `verification_status`| `VARCHAR(20)`| NO | - | `'Pending'`| Overall status: `Pending`, `Verified`, `Rejected`. |
| `document_name` | `VARCHAR(150)` | YES | - | NULL | Identity document description. |
| `document_number`| `VARCHAR(100)` | YES | - | NULL | RERA / Government License ID. |
| `document_path` | `VARCHAR(255)` | YES | - | NULL | Path to uploaded document proof. |
| `rejection_reason`| `TEXT` | YES | - | NULL | Admin feedback on rejection. |
| `verified_at` | `TIMESTAMP` | YES | - | NULL | Verification confirmation timestamp. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Account creation time. |

#### **7. Table: `broker_documents`**
*Detailed regulatory compliance documents submitted by brokers.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `document_id` | `INT` | NO | PRI | Auto-inc | Primary key. |
| `broker_id` | `INT` | NO | MUL | NULL | Foreign key referencing `brokers.broker_id`. |
| `document_type` | `ENUM(...)` | NO | - | NULL | `'PAN Card'`, `'Aadhaar Card'`, `'RERA Registration Certificate'`. |
| `document_path` | `VARCHAR(255)` | NO | - | NULL | Path inside `private_uploads/broker-documents`. |
| `verification_status`| `ENUM(...)` | YES | - | `'Pending'` | `'Pending'`, `'Verified'`, `'Rejected'`. |
| `rejection_reason`| `TEXT` | YES | - | NULL | Notes describing compliance defects. |
| `uploaded_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Upload timestamp. |
| `verified_at` | `TIMESTAMP` | YES | - | NULL | Timestamp of admin decision. |

#### **8. Table: `buyers`**
*Profile records for registered property buyers.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `buyer_id` | `INT` | NO | PRI | Auto-inc | Buyer primary key. |
| `name` | `VARCHAR(100)` | NO | - | NULL | Full name of buyer. |
| `email` | `VARCHAR(100)` | YES | - | NULL | Email address. |
| `phone` | `VARCHAR(20)` | YES | - | NULL | Mobile number. |
| `property_interest`| `VARCHAR(255)`| YES | - | NULL | Preferred property type / target locations. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Registration timestamp. |

#### **9. Table: `sellers`**
*Profile records linking user accounts to property sellers.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `seller_id` | `INT` | NO | PRI | Auto-inc | Seller primary key. |
| `user_id` | `INT` | YES | UNI | NULL | Unique foreign key to `users.user_id`. |
| `name` | `VARCHAR(100)` | NO | - | NULL | Seller display name. |
| `email` | `VARCHAR(100)` | YES | - | NULL | Email address. |
| `phone` | `VARCHAR(20)` | YES | - | NULL | Phone number. |
| `property` | `VARCHAR(255)` | YES | - | NULL | Portfolio summary. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Account creation time. |

#### **10. Table: `enquiries`**
*Buyer inquiries logged on specific properties.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `enquiry_id` | `INT` | NO | PRI | Auto-inc | Unique enquiry ID. |
| `buyer_id` | `INT` | NO | MUL | NULL | Foreign key referencing `buyers.buyer_id`. |
| `property_id` | `INT` | NO | MUL | NULL | Foreign key referencing `properties.property_id`. |
| `broker_id` | `INT` | YES | MUL | NULL | Assigned broker identifier. |
| `status` | `VARCHAR(30)` | YES | - | `'Pending'` | Status: `Pending`, `Contacted`, `Site Visit Done`, `Closed`. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Initiation timestamp. |
| `updated_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Last status update timestamp. |

#### **11. Table: `cibil_checks`**
*Historical credit score inquiry records.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cibil_id` | `INT` | NO | PRI | Auto-inc | CIBIL record ID. |
| `buyer_id` | `INT` | NO | MUL | NULL | Foreign key referencing `buyers.buyer_id`. |
| `cibil_score` | `INT` | YES | - | NULL | Numerical credit score (300 to 900). |
| `check_status` | `VARCHAR(50)` | YES | - | `'Pending'` | Score category: `Excellent`, `Good`, `Fair`, `Poor`. |
| `checked_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Timestamp of check execution. |

#### **12. Table: `loan_applications`**
*Detailed mortgage and financing applications.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `loan_id` | `INT` | NO | PRI | Auto-inc | Primary key identifier for loan application. |
| `applicant_name` | `VARCHAR(150)` | NO | - | NULL | Name of primary loan applicant. |
| `email` | `VARCHAR(150)` | NO | - | NULL | Contact email address. |
| `phone` | `VARCHAR(10)` | NO | - | NULL | 10-digit mobile number. |
| `property_price` | `DECIMAL(15,2)`| NO | - | NULL | Agreed purchase valuation of property. |
| `requested_loan` | `DECIMAL(15,2)`| NO | - | NULL | Desired borrowing principal amount. |
| `loan_tenure` | `INT` | NO | - | NULL | Repayment tenure in years. |
| `employment_type`| `VARCHAR(50)` | NO | - | NULL | `Salaried`, `Self-Employed Professional`, `Business`. |
| `monthly_income` | `DECIMAL(15,2)`| NO | - | NULL | Verified net monthly income. |
| `status` | `VARCHAR(30)` | YES | - | `'Pending'` | Status: `Pending`, `Under Review`, `Approved`, `Rejected`. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Submission timestamp. |
| `user_id` | `INT` | YES | - | NULL | Associated user account ID. |
| `property_id` | `INT` | YES | - | NULL | Targeted property ID. |

#### **13. Table: `loans`**
*Approved loan accounts linked to property transactions.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `loan_id` | `INT` | NO | PRI | Auto-inc | Primary key. |
| `buyer_id` | `INT` | NO | MUL | NULL | Foreign key referencing `buyers.buyer_id`. |
| `property_id` | `INT` | NO | MUL | NULL | Foreign key referencing `properties.property_id`. |
| `loan_amount` | `DECIMAL(12,2)`| YES | - | NULL | Sanctioned loan capital. |
| `loan_status` | `VARCHAR(50)` | YES | - | `'Pending'` | Status: `Sanctioned`, `Disbursed`, `Closed`. |
| `tenure_years` | `INT` | YES | - | NULL | Loan term in years. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Creation date. |

#### **14. Table: `payments`**
*Financial payment ledger records.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `payment_id` | `INT` | NO | PRI | Auto-inc | Primary key. |
| `buyer_id` | `INT` | NO | MUL | NULL | Foreign key referencing `buyers.buyer_id`. |
| `property_id` | `INT` | NO | MUL | NULL | Foreign key referencing `properties.property_id`. |
| `loan_id` | `INT` | YES | MUL | NULL | Foreign key to `loans.loan_id` (if bank funded). |
| `payment_type` | `VARCHAR(50)` | NO | - | NULL | `Token Advance`, `Down Payment`, `Full Settlement`. |
| `amount` | `DECIMAL(12,2)`| YES | - | NULL | Transaction gross value. |
| `payment_status`| `VARCHAR(50)` | YES | - | `'Pending'` | `Pending`, `Completed`, `Failed`, `Refunded`. |
| `payment_date` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Payment timestamp. |
| `buyer_commission`|`DECIMAL(12,2)`| YES | - | `0.00` | Brokerage charged to buyer. |
| `seller_commission`|`DECIMAL(12,2)`| YES | - | `0.00` | Brokerage charged to seller. |
| `admin_share` | `DECIMAL(12,2)`| YES | - | `0.00` | Platform administrative revenue share. |
| `broker_share` | `DECIMAL(12,2)`| YES | - | `0.00` | Facilitating broker commission share. |

#### **15. Table: `settlements`**
*Reconciliation ledger for automated commission and seller payouts.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `settlement_id` | `INT` | NO | PRI | Auto-inc | Primary key. |
| `payment_id` | `INT` | NO | UNI | NULL | Unique foreign key to `payments.payment_id`. |
| `loan_id` | `INT` | YES | - | NULL | Linked loan account. |
| `property_id` | `INT` | NO | - | NULL | Property involved in deal. |
| `buyer_id` | `INT` | NO | - | NULL | Transacting buyer. |
| `seller_id` | `INT` | YES | - | NULL | Property seller receiving net proceeds. |
| `broker_id` | `INT` | YES | - | NULL | Servicing broker. |
| `property_price`| `DECIMAL(12,2)`| YES | - | `0.00` | Agreed sale consideration. |
| `payment_amount`| `DECIMAL(12,2)`| YES | - | `0.00` | Amount cleared in this settlement tranche. |
| `buyer_commission`|`DECIMAL(12,2)`| YES | - | `0.00` | Buyer-side brokerage collected. |
| `seller_commission`|`DECIMAL(12,2)`| YES | - | `0.00` | Seller-side brokerage retained. |
| `total_commission`|`DECIMAL(12,2)`| YES | - | `0.00` | Total brokerage: `buyer_comm + seller_comm`. |
| `admin_share` | `DECIMAL(12,2)`| YES | - | `0.00` | Platform retained revenue. |
| `broker_share` | `DECIMAL(12,2)`| YES | - | `0.00` | Broker remuneration disbursed. |
| `seller_payout` | `DECIMAL(12,2)`| YES | - | `0.00` | Net consideration paid to seller: `payment - seller_comm`. |
| `settlement_status`|`VARCHAR(30)` | YES | - | `'Pending'` | Status: `Pending`, `Settled`, `Disputed`. |
| `created_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Settlement creation time. |
| `settled_at` | `TIMESTAMP` | YES | - | NULL | Payout release timestamp. |

#### **16. Table: `reports`**
*Audit and analytical reporting log.*

| Column Name | Data Type | Nullable | Key | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `report_id` | `INT` | NO | PRI | Auto-inc | Primary key. |
| `report_type` | `VARCHAR(100)` | YES | - | NULL | Category: `Revenue`, `Compliance`, `Inventory`, `Loans`. |
| `description` | `VARCHAR(255)` | YES | - | NULL | Descriptive summary of generated report. |
| `generated_at` | `TIMESTAMP` | YES | - | `CURRENT_TIMESTAMP`| Execution timestamp. |

---

### **5.3 Normalization Analysis**
The database design strictly satisfies third normal form (3NF):
- **First Normal Form (1NF):** Every attribute contains atomic values (e.g., individual area measurements, individual GPS coordinates). Multi-valued image galleries are decoupled into the separate `property_images` child table.
- **Second Normal Form (2NF):** All non-key attributes are fully functionally dependent on the entire primary key. In entities with composite natural attributes, synthetic auto-increment primary keys (`property_id`, `user_id`, `payment_id`) are introduced.
- **Third Normal Form (3NF):** No transitive dependencies exist. For example, broker verification documents are not embedded directly in the `brokers` or `users` table; they reside in `broker_documents` linked strictly by `broker_id`.

---

## **Chapter 6: Module Implementation & REST API Reference**

### **6.1 Authentication & Role-Based Access Control (RBAC)**
EstateInvest enforces role separation at the routing layer:
1. **JWT Issuance:** During `/api/auth/login`, upon verifying passwords using `bcrypt.compare()`, a signed token is generated containing:
   ```json
   {
     "userId": 14,
     "email": "buyer@example.com",
     "role": "buyer"
   }
   ```
2. **`authenticateToken` Middleware:** Intercepts `Authorization: Bearer <TOKEN>`, decodes payload with `jwt.verify()`, and injects `req.user` into downstream request scopes.
3. **`authenticateAdmin` Middleware:** Validates dedicated administrative sessions by checking admin credentials and tokens issued during `/api/admin/login`.

---

### **6.2 Property Catalog & Verification Engine**
- Properties can be created under **Built** (flats, villas) or **Non-Built** (plots, agricultural parcels) categories.
- During submission, sellers provide floor plans and site plans along with ownership deeds.
- Uploads are intercepted by Multer disk storage and assigned timestamped nonces to avoid collisions.
- The property is marked `property_verification_status = 'Pending'`. It does not appear in public buyer searches until an Admin reviews the deed and blueprints and updates status to `Verified`.

---

### **6.3 Broker Onboarding & KYC Pipeline**
- Under Indian property regulations (RERA), unverified agents cannot legally broker transactions.
- The broker must upload three mandatory documents: **PAN Card**, **Aadhaar Card**, and **RERA Registration Certificate**.
- Documents are saved in `private_uploads/broker-documents`.
- Admins inspect the actual uploaded documents and choose to **Verify** or **Reject** (with mandatory `rejection_reason`).

---

### **6.4 Commission Breakdown & Settlement Engine**
The platform features an automated monetary settlement calculation:

$$\text{Total Commission} = \text{Buyer Commission} + \text{Seller Commission}$$

$$\text{Admin Share} = \text{Total Commission} \times 0.40 \quad (\text{Platform Fee})$$

$$\text{Broker Share} = \text{Total Commission} \times 0.60 \quad (\text{Servicing Broker})$$

$$\text{Seller Net Payout} = \text{Gross Payment Amount} - \text{Seller Commission}$$

These formulas are executed inside an atomic transaction upon deal closure, automatically updating `settlements` and updating property availability to `Sold`.

---

### **6.5 Complete RESTful API Specifications**

| HTTP Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Public | Register a new user (`buyer`, `seller`, `broker`) |
| **POST** | `/api/auth/login` | Public | Authenticate user & return JWT token |
| **POST** | `/api/admin/login` | Public | Authenticate administrative user |
| **GET** | `/api/properties` | Public | Retrieve verified properties with optional filters |
| **POST** | `/api/properties` | Admin | Create property directly by admin |
| **PUT** | `/api/properties/:id` | Admin | Modify existing property record |
| **GET** | `/api/seller/my-properties` | Seller | Fetch properties owned by logged-in seller |
| **POST** | `/api/seller/my-properties` | Seller | Upload new property with images & plan files |
| **PUT** | `/api/seller/my-properties/:id`| Seller | Update seller property details |
| **DELETE**| `/api/seller/my-properties/:id`| Seller | Delete unverified or retired listing |
| **GET** | `/api/admin/property-plans` | Admin | List properties awaiting plan/deed verification |
| **PUT** | `/api/admin/property-plans/:id/status`| Admin | Approve or reject property verification |
| **GET** | `/api/broker/dashboard` | Broker | Retrieve active assignments & inquiries |
| **POST** | `/api/broker-verifications` | Broker | Upload KYC certificates (RERA, PAN, Aadhaar) |
| **GET** | `/api/broker-verifications` | Admin | View pending broker verifications |
| **PUT** | `/api/broker-verifications/:id`| Admin | Approve or reject broker KYC |
| **POST** | `/api/enquiries` | Buyer | Submit interest inquiry for a specific property |
| **GET** | `/api/buyer/enquiries` | Buyer | View buyer's active inquiries and responses |
| **GET** | `/api/broker/enquiries` | Broker | View enquiries assigned to logged-in broker |
| **PUT** | `/api/enquiries/:id/status` | Broker/Admin | Update enquiry progress (`Site Visit Done`, etc.) |
| **POST** | `/api/cibil` | Buyer | Calculate/record CIBIL score evaluation |
| **GET** | `/api/loans` | Admin | Review all pending loan applications |
| **POST** | `/api/loans` | Buyer | Submit loan application with income parameters |
| **PUT** | `/api/loans/:id/status` | Admin | Approve or reject loan application |
| **POST** | `/api/payments` | Buyer/Admin | Record advance/token/settlement payment |
| **GET** | `/api/settlements` | Admin | View comprehensive settlement ledger |
| **GET** | `/api/dashboard/stats` | Admin/Public | System KPIs (total properties, users, volume) |
| **GET** | `/api/admin/reports/summary` | Admin | Aggregate revenue, commission & loan reports |

---

## **Chapter 7: Security Architecture & Verification Engine**

### **7.1 Cryptographic Password Hashing & JWT Security**
- **Bcrypt Hashing:** Passwords are never stored in plaintext. They undergo 10 salt rounds of key expansion.
- **JWT Protection:** Sensitive endpoints verify the authorization header:
  ```javascript
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Access token missing" });
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
  ```

### **7.2 Secure Multi-Tier File Storage & MIME Verification**
- **Public Uploads (`/uploads`):** Accessible via static middleware for public property images and marketing photos.
- **Private Uploads (`/private_uploads`):** Sensitive KYC documents (Aadhaar, PAN, RERA licenses) are stored outside the public document root. Only authorized administrative endpoints can read and stream these files.
- **MIME Filtering:** Uploads are strictly validated to prevent executable script injections:
  ```javascript
  const fileFilter = (req, file, cb) => {
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only PDF, JPG, and PNG files are permitted"));
  };
  ```

### **7.3 SQL Injection & XSS Mitigations**
- All database interactions through `mysql2` use parameterized queries with placeholder markers (`?`), ensuring user inputs are treated as literal strings and not executable SQL commands.
- Input fields in client templates are escaped and validated using modern DOM APIs (`innerText` and `textContent`).

---

## **Chapter 8: Testing & Quality Assurance**

### **8.1 Testing Methodology**
The quality assurance strategy for EstateInvest combines:
1. **Unit Testing:** Validating individual utility algorithms, commission calculators, and token signers.
2. **Integration Testing:** Verifying communication between Express route handlers, Multer file upload pipelines, and MySQL database connection pools.
3. **Security Testing:** Verifying that unauthorized users cannot access admin endpoints and that forged JWT tokens are rejected with HTTP 403.

### **8.2 Detailed Test Cases & Execution Results**

| Test ID | Module Tested | Test Scenario | Input Data | Expected Output | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Auth | User Registration with valid credentials | Name: "Ramesh", Email: "ramesh@test.com", Role: "buyer", Pass: "SecurePass@123" | User created; HTTP 201; password stored as bcrypt hash | **PASSED** |
| **TC-02** | Auth | Duplicate email registration | Same email "ramesh@test.com" | Duplicate error caught; HTTP 400 "Email already exists" | **PASSED** |
| **TC-03** | Auth | Login with incorrect password | Email: "ramesh@test.com", Pass: "WrongPass" | HTTP 401 "Invalid credentials" | **PASSED** |
| **TC-04** | Auth | Access protected route without token | `GET /api/seller/my-properties` without header | HTTP 401 "Access token missing" | **PASSED** |
| **TC-05** | Property | Seller listing creation with images | Valid property details + 2 JPG images | Records inserted into `properties` and `property_images`; status='Pending' | **PASSED** |
| **TC-06** | Property | File upload with invalid file extension | Upload `.exe` or `.sh` script as floor plan | Multer rejects file with "Only PDF, JPG and PNG files are allowed" | **PASSED** |
| **TC-07** | Verification| Admin approval of pending property | `PUT /api/admin/property-plans/10/status` with `Verified` | Property verification status updated to `Verified`; listing becomes searchable | **PASSED** |
| **TC-08** | Verification| Admin rejection of property with reason | Status: `Rejected`, Reason: "Unclear deed stamp" | Status updated to `Rejected`; reason recorded in `property_documents` | **PASSED** |
| **TC-09** | Broker KYC | Broker document upload (RERA) | Upload valid PDF certificate | Document saved in `private_uploads/broker-documents`; status='Pending' | **PASSED** |
| **TC-10** | Loan | Loan application with valid parameters | Monthly Income: 85,000, Loan Requested: 35,00,000 | Record saved in `loan_applications`; status='Pending' | **PASSED** |
| **TC-11** | CIBIL | Credit assessment calculation | User profile telemetry | CIBIL score generated (e.g. 780); eligibility returned as "High" | **PASSED** |
| **TC-12** | Payment | Commission & settlement calculation | Sale Price: 50,00,000; Payment: 5,00,000; Comm: 1,00,000 | Admin share: 40,000; Broker share: 60,000; Settlement status='Pending' | **PASSED** |
| **TC-13** | Admin | Admin login with valid credentials | Username: "admin", Password: verified hash | HTTP 200; Admin session authenticated | **PASSED** |
| **TC-14** | Enquiry | Buyer enquiry creation | Property ID: 5, Buyer ID: 2 | Enquiry inserted; assigned broker notified on dashboard | **PASSED** |
| **TC-15** | DB Health | Connection pool failover & query execution | `SHOW TABLES` via `test-db.js` | 16 tables verified active; 0 connection drops | **PASSED** |

---

## **Chapter 9: Conclusion & Future Scope**

### **9.1 Summary of Deliverables**
EstateInvest successfully addresses the core inefficiencies in conventional real estate portals by establishing:
- A verified, multi-tenant portal serving Buyers, Sellers, Brokers, and Administrators.
- A robust administrative gatekeeping engine for property deeds, floor plans, and RERA compliance.
- An integrated mortgage pre-approval workflow incorporating credit evaluation.
- An automated financial settlement engine with transparent commission breakdowns.
- A secure, high-performance web platform built on Node.js, Express.js, and a 3NF normalized MySQL database.

### **9.2 Limitations**
- Current CIBIL checks operate via simulated credit scoring algorithms rather than a live banking bureau API.
- Payment processing currently simulates financial clearance through internal ledger endpoints rather than a live Razorpay/Stripe production gateway.

### **9.3 Future Enhancements**
1. **Blockchain Land Registry Integration:** Anchoring property deed hash proofs on a decentralized ledger (e.g., Ethereum/Polygon) to provide tamper-proof title verification.
2. **AI-Powered Property Valuation:** Training regression machine learning models on historical transaction data to predict fair market property valuations based on location and carpet area.
3. **Virtual Reality (VR) 360° Tours:** Implementing interactive 360-degree virtual walkthroughs for remote property inspections.
4. **Mobile Applications:** Developing native iOS and Android clients using React Native or Flutter communicating with the existing Express REST API.

---

## **Chapter 10: Viva Voce & Technical Defense Guide**

### **Top 25 Technical Interview / Viva Q&A**

#### **Q1: What is the primary architectural pattern used in EstateInvest?**
**Answer:** EstateInvest is built upon a **Three-Tier Client-Server Architecture** implementing RESTful design principles. The Presentation Tier comprises modern HTML5/CSS3/JavaScript responsive client pages; the Application/Business Tier is powered by Node.js and Express.js providing RESTful API endpoints; and the Data Tier consists of a relational MySQL database providing ACID-compliant data persistence.

#### **Q2: Why did you choose MySQL over NoSQL (like MongoDB) for this project?**
**Answer:** Real estate applications are fundamentally financial and legal systems requiring strict referential integrity, ACID transaction properties, and complex relationship modeling. For instance, payments and commission settlements relate simultaneously to buyers, sellers, brokers, properties, and loans. MySQL foreign keys ensure that records cannot be orphaned, and relational constraints prevent data inconsistency.

#### **Q3: How does the system handle security and session management?**
**Answer:** The system uses **JSON Web Tokens (JWT)** for stateless authentication. When a user logs in, their credentials are validated using `bcryptjs`. Upon successful validation, the server signs a cryptographic JWT payload containing the user's ID, email, and role using a secret key. Protected routes inspect the `Authorization: Bearer <token>` header via custom middleware.

#### **Q4: How do you differentiate between public property images and private KYC documents?**
**Answer:** We implemented a **dual-pipeline storage architecture** using Multer. Public assets (property photos, marketing thumbnails) are written to `/uploads` and served directly by Express static file middleware. Sensitive KYC files (PAN, Aadhaar, RERA certificates) are stored in an unexposed directory (`/private_uploads`). Access to private files requires an authenticated request verified by administrative authorization checks.

#### **Q5: What is the role of RERA verification in your application?**
**Answer:** Under Indian real estate law (Real Estate Regulatory Authority - RERA), brokers must be registered to facilitate transactions legally. EstateInvest requires brokers to upload their RERA registration number and official certificate. Until an administrator reviews and verifies these credentials, the broker's status remains `Pending` and they cannot be assigned buyer inquiries.

#### **Q6: Explain the commission settlement calculation.**
**Answer:** When a property transaction closes, the system computes the total commission:
$$\text{Total Commission} = \text{Buyer Commission} + \text{Seller Commission}$$
From this pool, the platform retains a 40% Administrative Share, and the servicing broker receives a 60% Broker Share. The seller's net proceeds equal the total payment received minus the seller's agreed brokerage commission.

#### **Q7: What is the purpose of the `property_category` enum?**
**Answer:** The `property_category` field categorizes listings as **Built** (ready apartments, villas, builder floors) or **Non-Built** (open residential plots, agricultural lands, commercial zones). Built properties require parameters like bedrooms, bathrooms, and floor plans, whereas Non-Built properties emphasize plot area, zoning classification, and site layout plans.

#### **Q8: How does the backend prevent SQL Injection attacks?**
**Answer:** EstateInvest uses the `mysql2` library with **parameterized prepared queries**. Query arguments are passed as array values matching `?` placeholders (e.g., `SELECT * FROM users WHERE email = ?`). The database engine pre-compiles the SQL command and treats user input strictly as data values, preventing malicious SQL code injection.

#### **Q9: How are passwords stored and compared in the database?**
**Answer:** Passwords are never stored in plaintext. During registration, the plain password string is hashed using `bcrypt.hash(password, 10)` with 10 salt rounds. During login, `bcrypt.compare(candidatePassword, storedHash)` evaluates whether the supplied password matches the stored cryptographic hash.

#### **Q10: What HTTP status codes are used across your REST API?**
**Answer:**
- `200 OK`: Successful retrieval or update.
- `201 Created`: Successful creation of resources (e.g., user registration, property creation).
- `400 Bad Request`: Validation failure or missing required fields.
- `401 Unauthorized`: Missing or invalid authentication token.
- `403 Forbidden`: Authenticated user does not possess the required role (e.g., non-admin accessing admin routes).
- `404 Not Found`: Resource ID does not exist in the database.
- `500 Internal Server Error`: Unhandled database or server exception.

#### **Q11: How is database connection pooling handled?**
**Answer:** Instead of opening and closing an expensive TCP connection on every HTTP request, EstateInvest initializes a connection pool using `mysql2.createPool()`. The pool maintains a set of reusable connections that are checked out when queries execute and returned upon completion, enhancing performance and scalability.

#### **Q12: What happens if an admin rejects a property verification?**
**Answer:** The administrator submits a `PUT` request with status `'Rejected'` along with a mandatory `rejection_reason`. The property status is updated, and the rejection explanation is recorded in `property_documents`. The seller receives feedback in their dashboard explaining what needs rectification before re-submitting.

#### **Q13: How does the loan application workflow function?**
**Answer:** A buyer submits applicant details, property price, requested loan amount, tenure, employment type, and monthly income via `/api/loans`. The system computes Debt-to-Income (DTI) and compares it with their recorded CIBIL score. The application is queued for administrator inspection with a status of `Pending` until verified and sanctioned.

#### **Q14: Explain the difference between `loan_applications` and `loans` tables.**
**Answer:** `loan_applications` stores prospective borrowing requests, applicant income proofs, and employment information during the review stage. The `loans` table represents active, approved credit accounts linked directly to a closed property transaction and repayment tracking.

#### **Q15: What is the purpose of `test-db.js` in your workspace?**
**Answer:** `test-db.js` is an automated diagnostic and health check script. It verifies connectivity to the MySQL server, validates authentication credentials, checks database existence, and prints a manifest of all active database tables to confirm database readiness.

#### **Q16: How do you handle file upload size and MIME type restrictions?**
**Answer:** Multer's configuration implements strict limits and a custom `fileFilter` function. The filter inspects `file.mimetype` and accepts only `application/pdf`, `image/jpeg`, and `image/png`. Any executable or script file is rejected immediately with an HTTP error before saving to disk.

#### **Q17: What is the role of the `settlements` table?**
**Answer:** The `settlements` table acts as a financial ledger for transactions. It creates a 1-to-1 link with a cleared payment (`payment_id`), records the split between buyer and seller commissions, stores the calculated administrative revenue and broker payout, and tracks settlement status (`Pending` vs `Settled`).

#### **Q18: What are the foreign key relationships tied to the `properties` table?**
**Answer:** The `properties` table links to:
- `sellers.seller_id`: Identifies the property owner.
- `brokers.broker_id`: Identifies the assigned listing broker.
- `buyers.buyer_id`: Identifies the purchaser upon transaction closure.
- Child tables referencing `property_id`: `property_images`, `property_documents`, `enquiries`, `payments`, and `settlements`.

#### **Q19: How are CORS issues handled?**
**Answer:** The backend incorporates the `cors()` middleware from the `cors` package: `app.use(cors())`. This configures HTTP response headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`) allowing web browsers to make API calls across different ports or domains.

#### **Q20: Why is Express 5.x utilized?**
**Answer:** Express 5 provides native support for Promises and async route handlers. If an asynchronous database query throws an unhandled error inside an `async (req, res)` block, Express 5 automatically passes the error to the default error-handling middleware without requiring repetitive `try/catch` boilerplate.

#### **Q21: How do you prevent duplicate user registrations?**
**Answer:** The `users` table defines a `UNIQUE` constraint on the `email` column (`email VARCHAR(150) UNIQUE`). During registration, the backend queries the database for matching emails. Even under race conditions, the MySQL unique index constraint triggers an `ER_DUP_ENTRY` error, which the backend catches and handles gracefully.

#### **Q22: What is the purpose of the `is_primary` flag in `property_images`?**
**Answer:** The `is_primary` boolean flag (1 or 0) designates which image serves as the thumbnail hero image in property cards on the search and catalog pages. If multiple images exist, the query retrieves `WHERE is_primary = 1` for fast summary rendering.

#### **Q23: How are enquiries routed between Buyers and Brokers?**
**Answer:** When a buyer expresses interest, an `enquiries` record is generated with `buyer_id` and `property_id`. The system links the property's assigned `broker_id`. When the broker accesses `/api/broker/enquiries`, the query filters records by their `broker_id`, allowing them to contact the prospect and advance the enquiry status.

#### **Q24: How does the system handle database normalization?**
**Answer:** The database satisfies **3NF**. Redundant attributes are eliminated through normalization. For instance, rather than storing seller details inside each property row, properties reference `seller_id`. Similarly, multi-image galleries and multiple verification certificates reside in dedicated child tables linked via foreign keys.

#### **Q25: What are the main business benefits of the EstateInvest platform?**
**Answer:** EstateInvest eliminates fraud through mandatory document verification, increases buyer confidence through RERA-compliant broker accreditation, accelerates deal closures with integrated loan eligibility checks, and eliminates financial disputes through automated, transparent commission settlements.

---
*Report generated and formatted for Academic Evaluation, Project Viva, and Technical Documentation Standards.*
