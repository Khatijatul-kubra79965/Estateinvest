
/* ============================================================
   ESTATEINVEST - COMPLETE SERVER.JS
   Node.js + Express + MySQL
   All modules + Authentication + Seller Dashboard
   ============================================================ */

const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");

const app = express();
console.log("RUNNING SERVER FILE:", __filename);
const PORT = 5000;
// BROKER DOCUMENT UPLOAD CONFIGURATION

const fs = require("fs");

const uploadFolder = path.join(__dirname, "private_uploads", "broker-documents");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadFolder);
    },

    filename: function (req, file, cb) {
        const uniqueName =
            Date.now() + "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF, JPG and PNG files are allowed."));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// SELLER PROPERTY DOCUMENT UPLOAD CONFIGURATION

const propertyDocumentFolder = path.join(
    __dirname,
    "private_uploads",
    "property-documents"
);

if (!fs.existsSync(propertyDocumentFolder)) {
    fs.mkdirSync(propertyDocumentFolder, { recursive: true });
}

const propertyDocumentStorage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, propertyDocumentFolder);
    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() + "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }

});

const propertyDocumentUpload = multer({

    storage: propertyDocumentStorage,

    fileFilter: function (req, file, cb) {

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF, JPG and PNG files are allowed."));
        }

    },

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});

// ==========================================
// PROPERTY IMAGE UPLOAD CONFIGURATION
// ==========================================

const propertyImageFolder = path.join(
    __dirname,
    "uploads",
    "property-images"
);

// Create folder automatically if it does not exist
if (!fs.existsSync(propertyImageFolder)) {
    fs.mkdirSync(propertyImageFolder, { recursive: true });
}

const propertyImageStorage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, propertyImageFolder);
    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() + "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }

});

const propertyImageUpload = multer({

    storage: propertyImageStorage,

    fileFilter: function (req, file, cb) {

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images are allowed."));
        }

    },

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 5
    }

});

/* =================================================
   PROPERTY FLOOR PLAN AND SITE PLAN UPLOAD
   ================================================= */

const propertyPlanFolder = path.join(
    __dirname,
    "uploads",
    "property-plans"
);

if (!fs.existsSync(propertyPlanFolder)) {
    fs.mkdirSync(propertyPlanFolder, { recursive: true });
}

const propertyPlanStorage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, propertyPlanFolder);
    },

    filename: function (req, file, cb) {

        const uniqueName =
            "plan-" +
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }

});

const propertyPlanUpload = multer({

    storage: propertyPlanStorage,

    fileFilter: function (req, file, cb) {

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF, JPG, PNG and WEBP files are allowed."));
        }

    },

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 2
    }

});


const JWT_SECRET = process.env.JWT_SECRET ||
    "estateinvest-local-development-secret";

// ============================================================
// 1. MIDDLEWARE
// ============================================================

app.use(express.json());
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
    "/uploads/property-images",
    express.static(
        path.join(__dirname, "uploads", "property-images")
    )
);

// ============================================================
// 2. DATABASE CONNECTION
// ============================================================

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "8095",
    database: "estateinvest",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error("MYSQL CONNECTION FAILED:", err.message);
        return;
    }

    console.log("MYSQL CONNECTED SUCCESSFULLY");
    connection.release();
});

// ============================================================
// 3. COMMON FUNCTIONS
// ============================================================

function errorResponse(res, err, message) {
    console.error(message, err.message);

    return res.status(500).json({
        success: false,
        message
    });
}

function validId(id) {
    return Number.isInteger(Number(id)) && Number(id) > 0;
}

function runQuery(res, sql, values, message, status = 200) {
    db.query(sql, values, (err, results) => {
        if (err) return errorResponse(res, err, message);
        res.status(status).json(results);
    });
}

// ============================================================
// 4. AUTHENTICATION MIDDLEWARE
// ============================================================

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Login required"
        });
    }

    jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        req.user = decodedUser;
        next();
    });
}

// ADMIN-ONLY AUTHENTICATION

function authenticateAdmin(req, res, next) {
    authenticateToken(req, res, () => {

        if (req.user.role !== "admin" || !req.user.admin_id) {
            return res.status(403).json({
                success: false,
                message: "Admin access only"
            });
        }

        next();
    });
}

// ============================================================
// 5. HOME AND TEST ROUTES
// ============================================================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.get("/api/broker-route-test", (req, res) => {
    res.json({
        success: true,
        message: "Broker route is registered"
    });
});
app.get("/api/test", (req, res) => {
    db.query("SELECT 1 AS result", (err) => {
        if (err) return errorResponse(res, err, "Database test failed");

        res.json({
            success: true,
            message: "EstateInvest server and database are working"
        });
    });
});

// ============================================================
// MODULE 1: ADMIN MANAGEMENT
// ============================================================


app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Username and password are required"
        });
    }

    const sql = `
        SELECT admin_id, username, password
        FROM admins
        WHERE username = ?
        LIMIT 1
    `;

    db.query(sql, [username], (err, results) => {
        if (err) {
            return errorResponse(res, err, "Admin login failed");
        }

        if (!results.length || results[0].password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        const admin = results[0];

        const token = jwt.sign(
            {
                admin_id: admin.admin_id,
                username: admin.username,
                role: "admin"
            },
            JWT_SECRET,
            { expiresIn: "60d" }
        );

        return res.json({
            success: true,
            message: "Admin login successful",
            token,
            admin: {
                admin_id: admin.admin_id,
                username: admin.username
            }
        });
    });
});


app.get("/api/admins", (req, res) => {
    runQuery(
        res,
        "SELECT admin_id, username, created_at FROM admins ORDER BY admin_id DESC",
        [],
        "Unable to load admins"
    );
});

// ============================================================
// MODULE 2: BUYER MANAGEMENT
// ============================================================


app.get("/api/buyers", (req, res) => {
    runQuery(
        res,
        `SELECT
            b.buyer_id AS id,
            b.name,
            b.email,
            b.phone,
            b.property_interest AS property,

            e.enquiry_id,
            p.title AS enquiry_property,
            br.name AS broker_name,
            e.status AS enquiry_status,
            e.created_at AS enquiry_date

        FROM buyers b

        LEFT JOIN enquiries e
            ON b.buyer_id = e.buyer_id

        LEFT JOIN properties p
            ON e.property_id = p.property_id

        LEFT JOIN brokers br
            ON e.broker_id = br.broker_id

        ORDER BY b.buyer_id DESC, e.created_at DESC`,
        [],
        "Unable to load buyers"
    );
});

app.post("/api/buyers", (req, res) => {
    const { name, email, phone, property } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Buyer name is required"
        });
    }

    const sql = `
        INSERT INTO buyers (name, email, phone, property_interest)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
        name.trim(),
        email?.trim() || null,
        phone?.trim() || null,
        property?.trim() || null
    ], (err, result) => {
        if (err) return errorResponse(res, err, "Unable to save buyer");

        res.status(201).json({
            success: true,
            message: "Buyer added successfully",
            id: result.insertId
        });
    });
});

app.put("/api/buyers/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email, phone, property } = req.body;

    if (!validId(id) || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Valid buyer ID and name are required"
        });
    }

    db.query(
        `UPDATE buyers
         SET name = ?, email = ?, phone = ?, property_interest = ?
         WHERE buyer_id = ?`,
        [
            name.trim(),
            email?.trim() || null,
            phone?.trim() || null,
            property?.trim() || null,
            id
        ],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to update buyer");

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Buyer not found"
                });
            }

            res.json({
                success: true,
                message: "Buyer updated successfully"
            });
        }
    );
});

app.delete("/api/buyers/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid buyer ID"
        });
    }

    db.query(
        "DELETE FROM buyers WHERE buyer_id = ?",
        [id],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to delete buyer");

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Buyer not found"
                });
            }

            res.json({
                success: true,
                message: "Buyer deleted successfully"
            });
        }
    );
});

// ============================================================
// MODULE 3: SELLER MANAGEMENT
// ============================================================

app.get("/api/sellers", (req, res) => {
    runQuery(
        res,
        "SELECT * FROM sellers ORDER BY seller_id DESC",
        [],
        "Unable to load sellers"
    );
});

app.post("/api/sellers", (req, res) => {
    const { name, email, phone, property } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Seller name is required"
        });
    }

    db.query(
        `INSERT INTO sellers (name, email, phone, property)
         VALUES (?, ?, ?, ?)`,
        [
            name.trim(),
            email?.trim() || null,
            phone?.trim() || null,
            property?.trim() || null
        ],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to save seller");

            res.status(201).json({
                success: true,
                message: "Seller added successfully",
                id: result.insertId
            });
        }
    );
});

app.put("/api/sellers/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email, phone, property } = req.body;

    if (!validId(id) || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Valid seller ID and name are required"
        });
    }

    db.query(
        `UPDATE sellers
         SET name = ?, email = ?, phone = ?, property = ?
         WHERE seller_id = ?`,
        [
            name.trim(),
            email?.trim() || null,
            phone?.trim() || null,
            property?.trim() || null,
            id
        ],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to update seller");

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Seller not found"
                });
            }

            res.json({
                success: true,
                message: "Seller updated successfully"
            });
        }
    );
});

app.delete("/api/sellers/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid seller ID"
        });
    }

    db.query(
        "DELETE FROM sellers WHERE seller_id = ?",
        [id],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to delete seller");

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Seller not found"
                });
            }

            res.json({
                success: true,
                message: "Seller deleted successfully"
            });
        }
    );
});

// ============================================================
// MODULE 4: BROKER MANAGEMENT
// ============================================================


// ============================================================
// MODULE 4 - BROKER MANAGEMENT
// ESTATEINVEST
// ============================================================


// ------------------------------------------------------------
// 1. GET ALL BROKERS
// ------------------------------------------------------------

app.get("/api/brokers", (req, res) => {

    runQuery(
        res,
        "SELECT * FROM brokers ORDER BY broker_id DESC",
        [],
        "Unable to load brokers"
    );

});


// ------------------------------------------------------------
// 2. ADD NEW BROKER
// ------------------------------------------------------------

app.post("/api/brokers", (req, res) => {

    const { name, email, phone, company } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Broker name is required"
        });
    }

    db.query(
        `INSERT INTO brokers (name, email, phone, company)
         VALUES (?, ?, ?, ?)`,

        [
            name.trim(),
            email?.trim() || null,
            phone?.trim() || null,
            company?.trim() || null
        ],

        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to save broker"
                );
            }

            res.status(201).json({
                success: true,
                message: "Broker added successfully",
                broker_id: result.insertId
            });

        }
    );

});


// ------------------------------------------------------------
// 3. UPDATE BROKER
// ------------------------------------------------------------

app.put("/api/brokers/:id", (req, res) => {

    const id = Number(req.params.id);

    const { name, email, phone, company } = req.body;

    if (!validId(id) || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Valid broker ID and name are required"
        });
    }

    db.query(
        `UPDATE brokers
         SET name = ?,
             email = ?,
             phone = ?,
             company = ?
         WHERE broker_id = ?`,

        [
            name.trim(),
            email?.trim() || null,
            phone?.trim() || null,
            company?.trim() || null,
            id
        ],

        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to update broker"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Broker not found"
                });
            }

            res.json({
                success: true,
                message: "Broker updated successfully"
            });

        }
    );

});


// ------------------------------------------------------------
// 4. DELETE BROKER
// ------------------------------------------------------------

app.delete("/api/brokers/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid broker ID"
        });
    }

    db.query(
        "DELETE FROM brokers WHERE broker_id = ?",
        [id],

        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to delete broker"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Broker not found"
                });
            }

            res.json({
                success: true,
                message: "Broker deleted successfully"
            });

        }
    );

});

// ============================================================
// BROKER DOCUMENT VERIFICATION
// ============================================================

// BROKER: VIEW OWN DOCUMENT VERIFICATION STATUS

app.get(
    "/api/broker/my-verification",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "broker") {
                return res.status(403).json({
                    success: false,
                    message: "Only brokers can access this page"
                });
            }

            const [brokers] = await db.promise().query(
                `SELECT broker_id, name, email
                 FROM brokers
                 WHERE LOWER(email) = LOWER(?)
                 LIMIT 1`,
                [req.user.email]
            );

            if (!brokers.length) {
                return res.status(404).json({
                    success: false,
                    message: "Broker record not found"
                });
            }

            const [documents] = await db.promise().query(
                `SELECT
                    document_id,
                    document_type,
                    verification_status,
                    rejection_reason,
                    uploaded_at,
                    verified_at
                 FROM broker_documents
                 WHERE broker_id = ?
                 ORDER BY document_id`,
                [brokers[0].broker_id]
            );

            res.json({
                success: true,
                broker: brokers[0],
                documents
            });

        } catch (err) {
            return errorResponse(
                res,
                err,
                "Unable to load broker verification"
            );
        }
    }
);


// BROKER: UPLOAD PAN, AADHAAR AND OPTIONAL RERA CERTIFICATE

app.post(
    "/api/broker/my-verification",
    authenticateToken,

    (req, res, next) => {
        if (req.user.role !== "broker") {
            return res.status(403).json({
                success: false,
                message: "Only brokers can upload documents"
            });
        }

        next();
    },

    upload.fields([
        { name: "panCard", maxCount: 1 },
        { name: "aadhaarCard", maxCount: 1 },
        { name: "reraCertificate", maxCount: 1 }
    ]),

    async (req, res) => {
        try {
            const panFile = req.files?.panCard?.[0];
            const aadhaarFile = req.files?.aadhaarCard?.[0];
            const reraFile = req.files?.reraCertificate?.[0];

            if (!panFile || !aadhaarFile) {
                return res.status(400).json({
                    success: false,
                    message: "PAN Card and Aadhaar Card are required. RERA certificate is optional."
                });
            }

            const [brokers] = await db.promise().query(
                `SELECT broker_id
                 FROM brokers
                 WHERE LOWER(email) = LOWER(?)
                 LIMIT 1`,
                [req.user.email]
            );

            if (!brokers.length) {
                return res.status(404).json({
                    success: false,
                    message: "Broker record not found"
                });
            }

            const brokerId = brokers[0].broker_id;

            const documents = [
                {
                    type: "PAN Card",
                    filename: panFile.filename
                },
                {
                    type: "Aadhaar Card",
                    filename: aadhaarFile.filename
                }
            ];

            // Add RERA only if the broker uploads it.
            if (reraFile) {
                documents.push({
                    type: "RERA Registration Certificate",
                    filename: reraFile.filename
                });
            }

            const sql = `
                INSERT INTO broker_documents
                (broker_id, document_type, document_path,
                 verification_status)
                VALUES (?, ?, ?, 'Pending')
                ON DUPLICATE KEY UPDATE
                    document_path = VALUES(document_path),
                    verification_status = 'Pending',
                    rejection_reason = NULL,
                    uploaded_at = CURRENT_TIMESTAMP,
                    verified_at = NULL
            `;

            for (const doc of documents) {
                await db.promise().query(
                    sql,
                    [brokerId, doc.type, doc.filename]
                );
            }

            res.json({
                success: true,
                message: reraFile
                    ? "PAN, Aadhaar and RERA documents uploaded. All submitted documents are Pending verification."
                    : "PAN and Aadhaar documents uploaded. Both are Pending verification."
            });

        } catch (err) {
            return errorResponse(
                res,
                err,
                "Unable to save broker documents"
            );
        }
    }
);


// ============================================================
// MODULE 5: PROPERTY MANAGEMENT
// ============================================================


app.get("/api/properties", (req, res) => {

    const sql = `
        SELECT p.*,
               s.name AS seller_name,
               b.name AS broker_name,
               bu.name AS buyer_name,

               (
                   SELECT pi.image_path
                   FROM property_images pi
                   WHERE pi.property_id = p.property_id
                   ORDER BY pi.is_primary DESC, pi.image_id ASC
                   LIMIT 1
               ) AS image_url

        FROM properties p
        LEFT JOIN sellers s ON p.seller_id = s.seller_id
        LEFT JOIN brokers b ON p.broker_id = b.broker_id
        LEFT JOIN buyers bu ON p.buyer_id = bu.buyer_id
        ORDER BY p.property_id DESC
    `;

    runQuery(res, sql, [], "Unable to load properties");

});

app.post("/api/properties", authenticateAdmin, (req, res) => {
    const {
        seller_id, broker_id, buyer_id,
        title, property_type, location, price, status
    } = req.body;

    const propertyPrice = Number(price);

    if (
        typeof title !== "string" || !title.trim() ||
        typeof property_type !== "string" || !property_type.trim() ||
        typeof location !== "string" || !location.trim() ||
        !Number.isFinite(propertyPrice) || propertyPrice <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Enter valid property details"
        });
    }

    db.query(
        `INSERT INTO properties
         (seller_id, broker_id, buyer_id, title,
          property_type, location, price, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            seller_id || null,
            broker_id || null,
            buyer_id || null,
            title.trim(),
            property_type.trim(),
            location.trim(),
            propertyPrice,
            status || "Available"
        ],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to save property");

            res.status(201).json({
                success: true,
                message: "Property added successfully",
                property_id: result.insertId
            });
        }
    );
});




 // ADMIN: UPDATE PROPERTY DETAILS AND CONTROL LISTING APPROVAL

app.put("/api/properties/:id", authenticateAdmin, async (req, res) => {
    try {
        const id = Number(req.params.id);

        const {
            seller_id, broker_id, buyer_id,
            title, property_type, location, price, status
        } = req.body;

        const propertyPrice = Number(price);
        const propertyStatus = status || "Pending";

        if (
            !validId(id) ||
            typeof title !== "string" || !title.trim() ||
            typeof property_type !== "string" || !property_type.trim() ||
            typeof location !== "string" || !location.trim() ||
            !Number.isFinite(propertyPrice) || propertyPrice <= 0 ||
            !["Available", "Sold", "Pending"].includes(propertyStatus)
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter valid property details"
            });
        }

        const connection = db.promise();

        // Verify mandatory requirements before making Available
        if (propertyStatus === "Available") {

            const [properties] = await connection.query(
                `SELECT
                    property_category,
                    listing_purpose,
                    property_verification_status,
                    floor_plan_path,
                    floor_plan_status,
                    site_plan_path,
                    site_plan_status
                 FROM properties
                 WHERE property_id = ?
                 LIMIT 1`,
                [id]
            );

            if (!properties.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found"
                });
            }

            const property = properties[0];

            const [documents] = await connection.query(
                `SELECT document_name, verification_status
                 FROM property_documents
                 WHERE property_id = ?`,
                [id]
            );

           
// Check whether at least one ownership proof is Verified.
const ownershipProofVerified = documents.some(doc => {
    const name = (doc.document_name || "").toLowerCase();

    return (
        (
            name.includes("sale deed") ||
            name.includes("title deed")
        ) &&
        doc.verification_status === "Verified"
    );
});


            const allDocumentsVerified =
                documents.length > 0 &&
                documents.every(
                    doc => doc.verification_status === "Verified"
                );

            // Determine applicable plan
            let planApproved = true;

            if (
                property.property_category === "Built" &&
                property.listing_purpose === "Sale"
            ) {
                planApproved =
                    Boolean(property.floor_plan_path) &&
                    property.floor_plan_status === "Verified";
            }

            else if (
                property.property_category === "Non-Built" &&
                property.listing_purpose === "Sale"
            ) {
                planApproved =
                    Boolean(property.site_plan_path) &&
                    property.site_plan_status === "Verified";
            }

            else if (
                property.property_category === "Built" &&
                property.listing_purpose === "Rent" &&
                property.floor_plan_path
            ) {
                planApproved =
                    property.floor_plan_status === "Verified";
            }

            // Rental listings may omit a floor plan.
            // Non-Built rental listings are not permitted.
            const validCategoryPurpose =
                property.property_category === "Built" ||
                (
                    property.property_category === "Non-Built" &&
                    property.listing_purpose === "Sale"
                );

            if (
                !validCategoryPurpose ||
                property.property_verification_status !== "Verified" ||
                !ownershipProofVerified ||
                !allDocumentsVerified ||
                !planApproved
            ) {
                return res.status(403).json({
                    success: false,
                    message: "Property cannot be made Available. Verify the Sale Deed or Title Deed, all uploaded documents and the applicable property plan first."
                });
            }
        }

        // Update property details
        const [result] = await connection.query(
            `UPDATE properties
             SET
                seller_id = ?,
                broker_id = ?,
                buyer_id = ?,
                title = ?,
                property_type = ?,
                location = ?,
                price = ?,
                status = ?
             WHERE property_id = ?`,
            [
                seller_id || null,
                broker_id || null,
                buyer_id || null,
                title.trim(),
                property_type.trim(),
                location.trim(),
                propertyPrice,
                propertyStatus,
                id
            ]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Property not found"
            });
        }

        return res.json({
            success: true,
            message: "Property updated successfully"
        });

    } catch (err) {
        console.error("Admin property update error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to update property"
        });
    }
});


// ============================================================
// SELLER DASHBOARD: ONLY LOGGED-IN SELLER'S PROPERTIES
// ============================================================


// ============================================================
// SELLER DASHBOARD: PRIVATE PROPERTY MANAGEMENT
// ============================================================

// Find the seller's database record using their login account.
function getSellerRecord(userId, callback) {
    db.query(
        `SELECT seller_id
         FROM sellers
         WHERE user_id = ?
         LIMIT 1`,
        [userId],
        (err, results) => {
            if (err) return callback(err);

            if (!results.length) {
                return callback(null, null);
            }

            callback(null, results[0]);
        }
    );
}

// ============================================================
// BROKER DASHBOARD API
// ============================================================

app.get("/api/broker/dashboard", authenticateToken, (req, res) => {

    if (req.user.role !== "broker") {
        return res.status(403).json({
            success: false,
            message: "Broker access only"
        });
    }

    const brokerSql = `
        SELECT broker_id, name, email, phone, company
        FROM brokers
        WHERE LOWER(email) = LOWER(?)
        LIMIT 1
    `;

    db.query(brokerSql, [req.user.email], (brokerError, brokerRows) => {

        if (brokerError) {
            return errorResponse(
                res, brokerError, "Unable to load broker profile"
            );
        }

        if (!brokerRows.length) {
            return res.status(404).json({
                success: false,
                message: "Broker profile not found"
            });
        }

        const broker = brokerRows[0];

        const propertySql = `
            SELECT
                p.*,
                s.name AS seller_name,
                s.email AS seller_email,
                s.phone AS seller_phone,
                bu.name AS buyer_name,
                bu.email AS buyer_email,
                bu.phone AS buyer_phone
            FROM properties p
            LEFT JOIN sellers s ON p.seller_id = s.seller_id
            LEFT JOIN buyers bu ON p.buyer_id = bu.buyer_id
            WHERE p.broker_id = ?
            ORDER BY p.property_id DESC
        `;

        db.query(
            propertySql,
            [broker.broker_id],
            (propertyError, properties) => {

                if (propertyError) {
                    return errorResponse(
                        res, propertyError, "Unable to load assigned properties"
                    );
                }

                return res.json({
                    success: true,
                    broker,
                    properties,
                    total_properties: properties.length
                });
            }
        );
    });
});


// GET: Load the logged-in seller's actual profile and Seller ID.
app.get("/api/seller/profile", authenticateToken, (req, res) => {

    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    getSellerRecord(req.user.user_id, (err, seller) => {

        if (err) {
            return errorResponse(
                res,
                err,
                "Unable to load seller profile"
            );
        }

        if (!seller) {
            return res.status(404).json({
                success: false,
                message: "Seller profile not found"
            });
        }

        res.json({
            success: true,
            seller_id: seller.seller_id
        });

    });

});

// GET: Load only the logged-in seller's properties.
app.get("/api/seller/my-properties", authenticateToken, (req, res) => {
    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    const sql = `
        SELECT p.*
        FROM properties p
        INNER JOIN sellers s ON p.seller_id = s.seller_id
        WHERE s.user_id = ?
        ORDER BY p.property_id DESC
    `;

    db.query(sql, [req.user.user_id], (err, results) => {
        if (err) {
            return errorResponse(res, err, "Unable to load your properties");
        }

        res.json(results);
    });
});




// POST: Register a new property for the logged-in seller.
app.post("/api/seller/my-properties", authenticateToken, (req, res) => {

    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    const {
        title,
        property_type,
        location,
        latitude,
        longitude,
        price,
        status,
        property_category,
        listing_purpose,
        plot_area,
        furnishing_status,
        monthly_rent,
        security_deposit,
        available_from
    } = req.body;

    const category = property_category;
    const purpose = listing_purpose;
    const propertyStatus = status || "Available";

    const mapLatitude = latitude === "" || latitude == null
        ? null : Number(latitude);

    const mapLongitude = longitude === "" || longitude == null
        ? null : Number(longitude);

    const salePrice = price === "" || price == null
        ? null : Number(price);

    const plotArea = plot_area === "" || plot_area == null
        ? null : Number(plot_area);

    const monthlyRent = monthly_rent === "" || monthly_rent == null
        ? null : Number(monthly_rent);

    const securityDeposit = security_deposit === "" || security_deposit == null
        ? 0 : Number(security_deposit);

    const allowedStatuses = ["Available", "Pending", "Sold"];

    const allowedFurnishing = [
        "Furnished",
        "Semi-Furnished",
        "Unfurnished"
    ];

    // Basic validation
    if (
        typeof title !== "string" || !title.trim() ||
        typeof property_type !== "string" || !property_type.trim() ||
        typeof location !== "string" || !location.trim() ||
        title.trim().length > 150 ||
        location.trim().length > 200 ||
        !["Built", "Non-Built"].includes(category) ||
        !["Sale", "Rent"].includes(purpose) ||
        !allowedStatuses.includes(propertyStatus)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid property details."
        });
    }

    // Validate map coordinates
    if (
        mapLatitude === null ||
        mapLongitude === null ||
        !Number.isFinite(mapLatitude) ||
        !Number.isFinite(mapLongitude) ||
        mapLatitude < -90 ||
        mapLatitude > 90 ||
        mapLongitude < -180 ||
        mapLongitude > 180
    ) {
        return res.status(400).json({
            success: false,
            message: "Please select the exact property location on the map."
        });
    }

    // Non-Built properties are sale-only
    if (category === "Non-Built" && purpose === "Rent") {
        return res.status(400).json({
            success: false,
            message: "Non-Built properties can only be listed for sale."
        });
    }

    // Validate sale properties
    if (purpose === "Sale") {
        if (
            salePrice === null ||
            !Number.isFinite(salePrice) ||
            salePrice <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid sale price."
            });
        }
    }

    // Validate rental properties
    if (purpose === "Rent") {
        if (
            monthlyRent === null ||
            !Number.isFinite(monthlyRent) ||
            monthlyRent <= 0 ||
            !Number.isFinite(securityDeposit) ||
            securityDeposit < 0 ||
            !available_from ||
            !/^\d{4}-\d{2}-\d{2}$/.test(available_from)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid monthly rent, security deposit and available date."
            });
        }
    }

    // Validate plot area for Non-Built properties
    if (
        category === "Non-Built" &&
        (
            plotArea === null ||
            !Number.isFinite(plotArea) ||
            plotArea <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid plot area."
        });
    }

    // Validate furnishing status for Built properties
    if (
        category === "Built" &&
        !allowedFurnishing.includes(furnishing_status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please select a furnishing status for this built property."
        });
    }

    getSellerRecord(req.user.user_id, (sellerError, seller) => {

        if (sellerError) {
            return errorResponse(
                res,
                sellerError,
                "Unable to find seller account"
            );
        }

        if (!seller) {
            return res.status(404).json({
                success: false,
                message: "Seller profile not found. Please contact the administrator."
            });
        }

        const sql = `
            INSERT INTO properties
            (
                seller_id,
                broker_id,
                buyer_id,
                title,
                property_type,
                location,
                latitude,
                longitude,
                price,
                status,
                property_category,
                listing_purpose,
                plot_area,
                furnishing_status,
                monthly_rent,
                security_deposit,
                available_from
            )
            VALUES (?, NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                seller.seller_id,
                title.trim(),
                property_type.trim(),
                location.trim(),
                mapLatitude,
                mapLongitude,
                purpose === "Sale" ? salePrice : null,
                propertyStatus,
                category,
                purpose,
                category === "Non-Built" ? plotArea : null,
                category === "Built" ? furnishing_status : null,
                purpose === "Rent" ? monthlyRent : null,
                purpose === "Rent" ? securityDeposit : null,
                purpose === "Rent" ? available_from : null
            ],
            (err, result) => {

                if (err) {
                    return errorResponse(
                        res,
                        err,
                        "Unable to register property"
                    );
                }

                res.status(201).json({
                    success: true,
                    message: "Property registered successfully",
                    property_id: result.insertId
                });

            }
        );

    });

});



// PUT: Update only a property belonging to the logged-in seller.
app.put("/api/seller/my-properties/:id", authenticateToken, (req, res) => {

    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    const propertyId = Number(req.params.id);

    const {
        title,
        property_type,
        location,
        latitude,
        longitude,
        price,
        status,
        property_category,
        listing_purpose,
        plot_area,
        furnishing_status,
        monthly_rent,
        security_deposit,
        available_from
    } = req.body;

    const category = property_category;
    const purpose = listing_purpose;
    const propertyStatus = status;

    const mapLatitude = latitude === "" || latitude == null
        ? null : Number(latitude);

    const mapLongitude = longitude === "" || longitude == null
        ? null : Number(longitude);

    const salePrice = price === "" || price == null
        ? null : Number(price);

    const plotArea = plot_area === "" || plot_area == null
        ? null : Number(plot_area);

    const monthlyRent = monthly_rent === "" || monthly_rent == null
        ? null : Number(monthly_rent);

    const securityDeposit = security_deposit === "" || security_deposit == null
        ? 0 : Number(security_deposit);

    const allowedStatuses = ["Available", "Pending", "Sold"];

    const allowedFurnishing = [
        "Furnished",
        "Semi-Furnished",
        "Unfurnished"
    ];

    // Basic validation
    if (
        !validId(propertyId) ||
        typeof title !== "string" || !title.trim() ||
        typeof property_type !== "string" || !property_type.trim() ||
        typeof location !== "string" || !location.trim() ||
        title.trim().length > 150 ||
        location.trim().length > 200 ||
        !["Built", "Non-Built"].includes(category) ||
        !["Sale", "Rent"].includes(purpose) ||
        !allowedStatuses.includes(propertyStatus)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid property details."
        });
    }

    // Validate map coordinates
    if (
        mapLatitude === null ||
        mapLongitude === null ||
        !Number.isFinite(mapLatitude) ||
        !Number.isFinite(mapLongitude) ||
        mapLatitude < -90 ||
        mapLatitude > 90 ||
        mapLongitude < -180 ||
        mapLongitude > 180
    ) {
        return res.status(400).json({
            success: false,
            message: "Please select the exact property location on the map."
        });
    }

    // Non-Built properties are sale-only
    if (category === "Non-Built" && purpose === "Rent") {
        return res.status(400).json({
            success: false,
            message: "Non-Built properties can only be listed for sale."
        });
    }

    // Validate sale price
    if (purpose === "Sale") {
        if (
            salePrice === null ||
            !Number.isFinite(salePrice) ||
            salePrice <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid sale price."
            });
        }
    }

    // Validate rental details
    if (purpose === "Rent") {
        if (
            monthlyRent === null ||
            !Number.isFinite(monthlyRent) ||
            monthlyRent <= 0 ||
            !Number.isFinite(securityDeposit) ||
            securityDeposit < 0 ||
            !available_from ||
            !/^\d{4}-\d{2}-\d{2}$/.test(available_from)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid monthly rent, security deposit and available date."
            });
        }
    }

    // Validate plot area
    if (
        category === "Non-Built" &&
        (
            plotArea === null ||
            !Number.isFinite(plotArea) ||
            plotArea <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid plot area."
        });
    }

    // Validate furnishing status
    if (
        category === "Built" &&
        !allowedFurnishing.includes(furnishing_status || "")
    ) {
        return res.status(400).json({
            success: false,
            message: "Please select a valid furnishing status."
        });
    }

    const sql = `
        UPDATE properties p
        INNER JOIN sellers s ON p.seller_id = s.seller_id
        SET
            p.title = ?,
            p.property_type = ?,
            p.location = ?,
            p.latitude = ?,
            p.longitude = ?,
            p.price = ?,
            p.status = ?,
            p.property_category = ?,
            p.listing_purpose = ?,
            p.plot_area = ?,
            p.furnishing_status = ?,
            p.monthly_rent = ?,
            p.security_deposit = ?,
            p.available_from = ?,

            p.floor_plan_path = CASE
                WHEN ? = 'Built' THEN p.floor_plan_path
                ELSE NULL
            END,

            p.floor_plan_status = CASE
                WHEN ? = 'Built' THEN p.floor_plan_status
                ELSE 'Not Required'
            END,

            p.floor_plan_rejection_reason = CASE
                WHEN ? = 'Built' THEN p.floor_plan_rejection_reason
                ELSE NULL
            END,

            p.site_plan_path = CASE
                WHEN ? = 'Non-Built' THEN p.site_plan_path
                ELSE NULL
            END,

            p.site_plan_status = CASE
                WHEN ? = 'Non-Built' THEN p.site_plan_status
                ELSE 'Not Required'
            END,

            p.site_plan_rejection_reason = CASE
                WHEN ? = 'Non-Built' THEN p.site_plan_rejection_reason
                ELSE NULL
            END,

            p.property_verification_status = 'Pending'

        WHERE p.property_id = ?
          AND s.user_id = ?
    `;

    db.query(
        sql,
        [
            title.trim(),
            property_type.trim(),
            location.trim(),
            mapLatitude,
            mapLongitude,
            purpose === "Sale" ? salePrice : null,
            propertyStatus,
            category,
            purpose,
            category === "Non-Built" ? plotArea : null,
            category === "Built" ? furnishing_status : null,
            purpose === "Rent" ? monthlyRent : null,
            purpose === "Rent" ? securityDeposit : null,
            purpose === "Rent" ? available_from : null,

            category,
            category,
            category,

            category,
            category,
            category,

            propertyId,
            req.user.user_id
        ],
        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to update property"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found in your account"
                });
            }

            res.json({
                success: true,
                message: "Property updated successfully"
            });

        }
    );

});

// DELETE: Delete only a property belonging to the logged-in seller.
app.delete("/api/seller/my-properties/:id", authenticateToken, (req, res) => {
    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    const propertyId = Number(req.params.id);

    if (!validId(propertyId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid property ID"
        });
    }

    const sql = `
        DELETE p
        FROM properties p
        INNER JOIN sellers s ON p.seller_id = s.seller_id
        WHERE p.property_id = ?
          AND s.user_id = ?
    `;

    db.query(
        sql,
        [propertyId, req.user.user_id],
        (err, result) => {
            if (err) {
                return errorResponse(res, err, "Unable to delete property");
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found in your account"
                });
            }

            res.json({
                success: true,
                message: "Property deleted successfully"
            });
        }
    );
});


// ============================================================
// MODULE 6: PROPERTY DOCUMENT VERIFICATION
// ============================================================


// ==========================================
// MODULE 6: PROPERTY DOCUMENT VERIFICATION
// ==========================================

// ADMIN: VIEW ALL PROPERTY DOCUMENTS, PROPERTY PHOTOS AND PLANS
app.get(
    "/api/property-documents",
    authenticateAdmin,
    (req, res) => {

        const documentsSql = `
            SELECT
                d.*,
                p.title AS property_title,
                p.property_category,
                p.listing_purpose,
                p.property_verification_status,
                p.floor_plan_path,
                p.floor_plan_status,
                p.floor_plan_rejection_reason,
                p.site_plan_path,
                p.site_plan_status,
                p.site_plan_rejection_reason,

                (
                    SELECT pi.image_path
                    FROM property_images pi
                    WHERE pi.property_id = d.property_id
                    ORDER BY pi.is_primary DESC, pi.image_id DESC
                    LIMIT 1
                ) AS property_image

            FROM property_documents d

            LEFT JOIN properties p
                ON d.property_id = p.property_id

            ORDER BY d.document_id DESC
        `;

        const plansSql = `
            SELECT
                property_id,
                title AS property_title,
                property_category,
                listing_purpose,
                property_verification_status,
                floor_plan_path,
                floor_plan_status,
                floor_plan_rejection_reason,
                site_plan_path,
                site_plan_status,
                site_plan_rejection_reason
            FROM properties
            WHERE floor_plan_path IS NOT NULL
               OR site_plan_path IS NOT NULL
            ORDER BY property_id DESC
        `;

        db.query(documentsSql, (documentError, documents) => {

            if (documentError) {
                console.error("Load property documents error:", documentError);

                return res.status(500).json({
                    success: false,
                    message: "Unable to load property documents"
                });
            }

            db.query(plansSql, (planError, plans) => {

                if (planError) {
                    console.error("Load property plans error:", planError);

                    return res.status(500).json({
                        success: false,
                        message: "Unable to load property plans"
                    });
                }

                return res.json({
                    success: true,
                    documents: documents,
                    plans: plans
                });

            });
        });
    }
);


// ADMIN: VIEW OWNERSHIP DOCUMENT FILE
app.get(
    "/api/admin/property-documents/:id/file",
    authenticateAdmin,
    (req, res) => {

        const documentId = req.params.id;

        const sql = `
            SELECT document_path
            FROM property_documents
            WHERE document_id = ?
        `;

        db.query(sql, [documentId], (err, results) => {

            if (err) {
                console.error("Document file error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Unable to retrieve document"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Document not found"
                });
            }

            const fileName = path.basename(results[0].document_path);

            const filePath = path.join(
                __dirname,
                "private_uploads",
                "property-documents",
                fileName
            );

            if (!fs.existsSync(filePath)) {
                return res.status(404).json({
                    success: false,
                    message: "Uploaded document file not found"
                });
            }

            res.sendFile(filePath);
        });
    }
);
// ADMIN: VIEW ALL UPLOADED FLOOR PLANS AND SITE PLANS
app.get(
    "/api/admin/property-plans",
    authenticateAdmin,
    (req, res) => {

        const sql = `
            SELECT
                property_id,
                title,
                location,
                property_category,
                listing_purpose,
                property_verification_status,
                floor_plan_path,
                floor_plan_status,
                floor_plan_rejection_reason,
                site_plan_path,
                site_plan_status,
                site_plan_rejection_reason
            FROM properties
            WHERE
                (floor_plan_path IS NOT NULL AND floor_plan_path <> '')
                OR
                (site_plan_path IS NOT NULL AND site_plan_path <> '')
            ORDER BY property_id DESC
        `;

        db.query(sql, (err, results) => {
            if (err) {
                console.error("Admin property plans error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Unable to load property plans."
                });
            }

            return res.json({
                success: true,
                plans: results
            });
        });
    }
);

/* ADMIN: LOAD ALL UPLOADED PROPERTY PLANS */

app.get("/api/admin/property-plans", authenticateAdmin, (req, res) => {

    const sql = `
        SELECT
            property_id,
            title,
            location,
            property_category,
            listing_purpose,
            property_verification_status,
            floor_plan_path,
            floor_plan_status,
            floor_plan_rejection_reason,
            site_plan_path,
            site_plan_status,
            site_plan_rejection_reason
        FROM properties
        WHERE
            (floor_plan_path IS NOT NULL AND floor_plan_path <> '')
            OR
            (site_plan_path IS NOT NULL AND site_plan_path <> '')
        ORDER BY property_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Admin property plans error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to load property plans."
            });
        }

        return res.json({
            success: true,
            plans: results
        });
    });
});
// ADMIN: LOAD ALL PROPERTY FLOOR PLANS AND SITE PLANS
app.get("/api/admin/property-plans", authenticateAdmin, (req, res) => {

    const sql = `
        SELECT
            property_id,
            title AS property_title,
            location,
            property_category,
            listing_purpose,
            property_verification_status,
            floor_plan_path,
            floor_plan_status,
            floor_plan_rejection_reason,
            site_plan_path,
            site_plan_status,
            site_plan_rejection_reason
        FROM properties
        WHERE
            (floor_plan_path IS NOT NULL AND floor_plan_path <> '')
            OR
            (site_plan_path IS NOT NULL AND site_plan_path <> '')
        ORDER BY property_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Admin property plans error:", err);
            return res.status(500).json({
                success: false,
                message: "Unable to load property plans."
            });
        }

        res.json({
            success: true,
            plans: results
        });
    });
});


// ADMIN: VIEW PROPERTY FLOOR PLAN OR SITE PLAN
app.get(
    "/api/admin/properties/:id/plan/:type",
    authenticateAdmin,
    (req, res) => {

        const propertyId = Number(req.params.id);
        const planType = req.params.type;

        if (
            !validId(propertyId) ||
            !["floor", "site"].includes(planType)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid property ID or plan type"
            });
        }

        const sql = `
            SELECT
                property_category,
                floor_plan_path,
                site_plan_path
            FROM properties
            WHERE property_id = ?
            LIMIT 1
        `;

        db.query(sql, [propertyId], (err, results) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to retrieve property plan"
                );
            }

            if (!results.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found"
                });
            }

            const property = results[0];

            const correctType =
                (planType === "floor" &&
                    property.property_category === "Built") ||
                (planType === "site" &&
                    property.property_category === "Non-Built");

            if (!correctType) {
                return res.status(400).json({
                    success: false,
                    message: "This plan type does not match the property category."
                });
            }

            const storedFilename = planType === "floor"
                ? property.floor_plan_path
                : property.site_plan_path;

            if (!storedFilename) {
                return res.status(404).json({
                    success: false,
                    message: "Property plan has not been uploaded."
                });
            }

            const safeFilename = path.basename(storedFilename);

            // CORRECT FOLDER: uploads/property-plans
            const filePath = path.join(
                __dirname,
                "uploads",
                "property-plans",
                safeFilename
            );

            console.log("ADMIN PLAN FILE CHECK:", filePath);

            if (!fs.existsSync(filePath)) {
                return res.status(404).json({
                    success: false,
                    message: "Uploaded plan file not found."
                });
            }

            return res.sendFile(filePath);
        });
    }
);

// ============================================================
// ADMIN: VERIFY OR REJECT PROPERTY FLOOR PLAN / SITE PLAN
// ============================================================

app.put(
    "/api/admin/properties/:id/plan/:type/status",
    authenticateAdmin,
    async (req, res) => {
        try {
            const propertyId = Number(req.params.id);
            const planType = req.params.type;

            const { verification_status, rejection_reason } = req.body;

            const allowedStatuses = [
                "Pending",
                "Verified",
                "Rejected"
            ];

            if (
                !validId(propertyId) ||
                !["floor", "site"].includes(planType) ||
                !allowedStatuses.includes(verification_status)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid property ID, plan type or status."
                });
            }

            if (
                verification_status === "Rejected" &&
                (
                    typeof rejection_reason !== "string" ||
                    !rejection_reason.trim()
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Rejection reason is required."
                });
            }

            const connection = db.promise();

            // Get property details
            
const [properties] = await connection.query(
    `SELECT
        property_category,
        listing_purpose,
        floor_plan_path,
        floor_plan_status,
        site_plan_path,
        site_plan_status
     FROM properties
     WHERE property_id = ?
     LIMIT 1`,
    [propertyId]
);


            if (!properties.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found."
                });
            }

            const property = properties[0];

            // Check that plan type matches property category
            const correctType =
                (planType === "floor" &&
                    property.property_category === "Built") ||
                (planType === "site" &&
                    property.property_category === "Non-Built");

            if (!correctType) {
                return res.status(400).json({
                    success: false,
                    message: "Plan type does not match property category."
                });
            }

            const planPath = planType === "floor"
                ? property.floor_plan_path
                : property.site_plan_path;

            if (!planPath) {
                return res.status(404).json({
                    success: false,
                    message: "No plan uploaded for this property."
                });
            }

            const statusColumn = planType === "floor"
                ? "floor_plan_status"
                : "site_plan_status";

            const reasonColumn = planType === "floor"
                ? "floor_plan_rejection_reason"
                : "site_plan_rejection_reason";

            // Update individual plan status
            await connection.query(
                `UPDATE properties
                 SET ${statusColumn} = ?,
                     ${reasonColumn} = ?
                 WHERE property_id = ?`,
                [
                    verification_status,
                    verification_status === "Rejected"
                        ? rejection_reason.trim()
                        : null,
                    propertyId
                ]
            );

            // Get all ownership documents
            const [documents] = await connection.query(
                `SELECT
                    document_name,
                    verification_status
                 FROM property_documents
                 WHERE property_id = ?`,
                [propertyId]
            );

            // Check mandatory Sale Deed / Title Deed
            const ownershipProof = documents.find(doc => {
                const name = (doc.document_name || "").toLowerCase();

                return (
                    name.includes("sale deed") ||
                    name.includes("title deed")
                );
            });

            const ownershipProofVerified =
                ownershipProof &&
                ownershipProof.verification_status === "Verified";

            const allDocumentsVerified =
                documents.length > 0 &&
                documents.every(
                    doc => doc.verification_status === "Verified"
                );

            const hasRejectedDocument = documents.some(
                doc => doc.verification_status === "Rejected"
            );

            // Determine applicable plan requirement
            let planRequired = false;
            let applicablePlanStatus = "Not Required";

            if (
                property.property_category === "Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                applicablePlanStatus = property.floor_plan_status;
            } else if (
                property.property_category === "Non-Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                applicablePlanStatus = property.site_plan_status;
            } else if (
                property.property_category === "Built" &&
                property.listing_purpose === "Rent" &&
                property.floor_plan_path
            ) {
                planRequired = true;
                applicablePlanStatus = property.floor_plan_status;
            }

            // Use the newly submitted status for this plan
            if (planType === "floor") {
                applicablePlanStatus = verification_status;
            } else if (
                property.property_category === "Non-Built"
            ) {
                applicablePlanStatus = verification_status;
            }

            // Calculate overall verification status
            let overallStatus = "Pending";

            if (
                hasRejectedDocument ||
                applicablePlanStatus === "Rejected"
            ) {
                overallStatus = "Rejected";
            } else if (
                ownershipProofVerified &&
                allDocumentsVerified &&
                (!planRequired ||
                    applicablePlanStatus === "Verified")
            ) {
                overallStatus = "Verified";
            }

            await connection.query(
                `UPDATE properties
                 SET property_verification_status = ?
                 WHERE property_id = ?`,
                [overallStatus, propertyId]
            );

            return res.json({
                success: true,
                message: `Property ${planType} plan ${verification_status.toLowerCase()} successfully.`,
                plan_status: verification_status,
                property_verification_status: overallStatus
            });

        } catch (err) {
            console.error("Plan verification error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to update plan verification status."
            });
        }
    }
);

// SELLER: VIEW ONLY THEIR OWN DOCUMENTS
app.get("/api/seller/my-documents", authenticateToken, (req, res) => {

    if (req.user.role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "Seller access only"
        });
    }

    const sql = `
        SELECT d.*, p.title AS property_title
        FROM property_documents d
        INNER JOIN properties p
        ON d.property_id = p.property_id
        INNER JOIN sellers s
        ON p.seller_id = s.seller_id
        WHERE s.user_id = ?
        ORDER BY d.document_id DESC
    `;

    db.query(sql, [req.user.user_id], (err, results) => {

        if (err) {
            console.error("Seller documents error:", err);
            return res.status(500).json({
                success: false,
                message: "Unable to load your documents"
            });
        }

        res.json(results);
    });
});

// ============================================================
// SELLER: VIEW THEIR OWN PROPERTY DOCUMENT FILE
// ============================================================

app.get(
    "/api/seller/my-documents/:id/file",
    authenticateToken,
    (req, res) => {

        // Allow only sellers.
        if (req.user.role !== "seller") {
            return res.status(403).json({
                success: false,
                message: "Seller access only"
            });
        }

        const documentId = Number(req.params.id);

        if (
            !Number.isInteger(documentId) ||
            documentId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid document ID"
            });
        }

        // Verify that this document belongs to the logged-in seller.
        const sql = `
            SELECT d.document_path
            FROM property_documents d

            INNER JOIN properties p
                ON d.property_id = p.property_id

            INNER JOIN sellers s
                ON p.seller_id = s.seller_id

            WHERE d.document_id = ?
              AND s.user_id = ?

            LIMIT 1
        `;

        db.query(
            sql,
            [documentId, req.user.user_id],
            (err, results) => {

                if (err) {
                    console.error(
                        "Seller document viewing error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message: "Unable to retrieve your document"
                    });
                }

                if (!results.length) {
                    return res.status(404).json({
                        success: false,
                        message: "Document not found or you do not have permission to access it"
                    });
                }

                const fileName = path.basename(
                    results[0].document_path || ""
                );

                if (!fileName) {
                    return res.status(404).json({
                        success: false,
                        message: "Document file not found"
                    });
                }

                const filePath = path.join(
                    __dirname,
                    "private_uploads",
                    "property-documents",
                    fileName
                );

                if (!fs.existsSync(filePath)) {
                    return res.status(404).json({
                        success: false,
                        message: "Uploaded document file is missing"
                    });
                }

                return res.sendFile(filePath);
            }
        );
    }
);


 // SELLER: UPLOAD PHOTOS FOR THEIR OWN PROPERTY

app.post(
    "/api/seller/my-properties/:id/images",
    authenticateToken,
    (req, res) => {

        if (req.user.role !== "seller") {
            return res.status(403).json({
                success: false,
                message: "Seller access only"
            });
        }

        const propertyId = Number(req.params.id);

        if (!validId(propertyId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid property ID"
            });
        }

        propertyImageUpload.array("propertyImages", 5)(
            req,
            res,
            (uploadError) => {

                if (uploadError) {
                    return res.status(400).json({
                        success: false,
                        message: uploadError.message
                    });
                }

                if (!req.files || req.files.length === 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Please select at least one property photo"
                    });
                }

                const cleanupFiles = () => {
                    req.files.forEach(file => {
                        fs.unlink(file.path, () => {});
                    });
                };

              
               
const ownershipSql = `
    SELECT p.property_id, p.seller_id, p.property_category, p.status
    FROM properties p
    INNER JOIN sellers s ON s.seller_id = p.seller_id
    WHERE p.property_id = ?
      AND s.user_id = ?
    LIMIT 1
`;

db.query(
    ownershipSql,
    [propertyId, req.user.user_id],
    (ownershipError, properties) => {


                        if (ownershipError) {
                            cleanupFiles();

                            return errorResponse(
                                res,
                                ownershipError,
                                "Unable to verify property ownership"
                            );
                        }

                        if (!properties.length) {
                            cleanupFiles();

                            return res.status(403).json({
                                success: false,
                                message: "You can upload photos only for your own properties"
                            });
                        }

                        const countSql = `
                            SELECT COUNT(*) AS total
                            FROM property_images
                            WHERE property_id = ?
                        `;

                        db.query(
                            countSql,
                            [propertyId],
                            (countError, countResults) => {

                                if (countError) {
                                    cleanupFiles();

                                    return errorResponse(
                                        res,
                                        countError,
                                        "Unable to check existing property photos"
                                    );
                                }

                                const existingCount =
                                    Number(countResults[0].total);

                                const rows = req.files.map(
                                    (file, index) => [
                                        propertyId,
                                        "/uploads/property-images/" + file.filename,
                                        existingCount === 0 && index === 0 ? 1 : 0
                                    ]
                                );

                                const insertSql = `
                                    INSERT INTO property_images
                                    (property_id, image_path, is_primary)
                                    VALUES ?
                                `;

                                db.query(
                                    insertSql,
                                    [rows],
                                    (insertError, result) => {

                                        if (insertError) {
                                            cleanupFiles();

                                            return errorResponse(
                                                res,
                                                insertError,
                                                "Unable to save property photos"
                                            );
                                        }

                                        res.status(201).json({
                                            success: true,
                                            message: "Property photos uploaded successfully",
                                            uploaded_count: result.affectedRows
                                        });

                                    }
                                );

                            }
                        );

                    }
                );

            }
        );
    }
);



// SELLER: UPLOAD FLOOR PLAN OR SITE PLAN
app.post(
    "/api/seller/my-properties/:id/plan",
    authenticateToken,
    (req, res) => {

        if (req.user.role !== "seller") {
            return res.status(403).json({
                success: false,
                message: "Seller access only"
            });
        }

        const propertyId = Number(req.params.id);

        if (!validId(propertyId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid property ID"
            });
        }

        propertyPlanUpload.fields([
            { name: "floorPlanFile", maxCount: 1 },
            { name: "sitePlanFile", maxCount: 1 }
        ])(req, res, (uploadError) => {

            if (uploadError) {
                return res.status(400).json({
                    success: false,
                    message: uploadError.message
                });
            }

            const floorFile = req.files?.floorPlanFile?.[0];
            const siteFile = req.files?.sitePlanFile?.[0];

            if (!floorFile && !siteFile) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a Floor Plan or Site Plan."
                });
            }

            const cleanupFiles = () => {
                [floorFile, siteFile].filter(Boolean).forEach(file => {
                    fs.unlink(file.path, () => {});
                });
            };

            // Verify property ownership and retrieve its status
           
const loggedInUserId = Number(req.user.user_id);

console.log("PHOTO UPLOAD OWNERSHIP CHECK:", {
    propertyId: propertyId,
    loggedInUserId: loggedInUserId,
    role: req.user.role
});

const ownershipSql = `
    SELECT
        p.property_id,
        p.seller_id,
        p.property_category,
        p.status,
        s.user_id
    FROM properties p
    INNER JOIN sellers s
        ON s.seller_id = p.seller_id
    WHERE p.property_id = ?
      AND s.user_id = ?
    LIMIT 1
`;

db.query(
    ownershipSql,
    [propertyId, loggedInUserId],
    (ownershipError, properties) => {


                    if (ownershipError) {
                        cleanupFiles();
                        return errorResponse(
                            res,
                            ownershipError,
                            "Unable to verify property ownership"
                        );
                    }

                    if (!properties || properties.length === 0) {
                        cleanupFiles();
                        return res.status(403).json({
                            success: false,
                            message: "You can upload plans only for your own properties."
                        });
                    }

                    const property = properties[0];
                    const category = property.property_category;

                    if (String(property.status).toLowerCase() === "sold") {
                        cleanupFiles();
                        return res.status(400).json({
                            success: false,
                            message: "Plans cannot be uploaded for a sold property."
                        });
                    }

                    if (
                        (category === "Built" && (!floorFile || siteFile)) ||
                        (category === "Non-Built" && (!siteFile || floorFile))
                    ) {
                        cleanupFiles();
                        return res.status(400).json({
                            success: false,
                            message: category === "Built"
                                ? "Built properties require a Floor Plan only."
                                : "Non-Built properties require a Site Plan only."
                        });
                    }

                    if (category !== "Built" && category !== "Non-Built") {
                        cleanupFiles();
                        return res.status(400).json({
                            success: false,
                            message: "Invalid property category."
                        });
                    }

                    const column = category === "Built"
                        ? "floor_plan_path"
                        : "site_plan_path";

                    const statusColumn = category === "Built"
                        ? "floor_plan_status"
                        : "site_plan_status";

                    const rejectionColumn = category === "Built"
                        ? "floor_plan_rejection_reason"
                        : "site_plan_rejection_reason";

                    const file = category === "Built"
                        ? floorFile
                        : siteFile;

                    const updateSql = `
                        UPDATE properties
                        SET ${column} = ?,
                            ${statusColumn} = 'Pending',
                            ${rejectionColumn} = NULL,
                            property_verification_status = 'Pending'
                        WHERE property_id = ?
                    `;

                    db.query(
                        updateSql,
                        [file.filename, propertyId],
                        (updateError) => {

                            if (updateError) {
                                cleanupFiles();
                                return errorResponse(
                                    res,
                                    updateError,
                                    "Unable to save property plan"
                                );
                            }

                            return res.status(200).json({
                                success: true,
                                message: category === "Built"
                                    ? "Floor Plan uploaded successfully. Verification is pending."
                                    : "Site Plan uploaded successfully. Verification is pending."
                            });
                        }
                    );
                }
            );
        });
    }
);



// SELLER: SUBMIT DOCUMENT FOR THEIR OWN PROPERTY

app.post(
    "/api/seller/my-documents",
    authenticateToken,
    (req, res) => {

        if (req.user.role !== "seller") {
            return res.status(403).json({
                success: false,
                message: "Seller access only"
            });
        }

        // Handle file upload and return JSON errors.
        propertyDocumentUpload.single("documentFile")(
            req,
            res,
            (uploadError) => {

                if (uploadError) {
                    return res.status(400).json({
                        success: false,
                        message: uploadError.message
                    });
                }

                const {
                    property_id,
                    document_name,
                    document_number
                } = req.body;

                const propertyId = Number(property_id);

                if (
                    !Number.isInteger(propertyId) ||
                    propertyId <= 0 ||
                    typeof document_name !== "string" ||
                    !document_name.trim() ||
                    typeof document_number !== "string" ||
                    !document_number.trim()
                ) {
                    if (req.file) {
                        fs.unlink(req.file.path, () => {});
                    }

                    return res.status(400).json({
                        success: false,
                        message: "Enter valid document details"
                    });
                }

                if (!req.file) {
                    return res.status(400).json({
                        success: false,
                        message: "Please select a document file"
                    });
                }

                const checkSql = `
                    SELECT p.property_id
                    FROM properties p
                    INNER JOIN sellers s
                    ON p.seller_id = s.seller_id
                    WHERE p.property_id = ?
                    AND s.user_id = ?
                    LIMIT 1
                `;

               
db.query(
    checkSql,
    [propertyId, req.user.user_id],
    (checkError, properties) => {

        if (checkError) {
            fs.unlink(req.file.path, () => {});

            return errorResponse(
                res,
                checkError,
                "Unable to verify property ownership"
            );
        }

        if (!properties.length) {
            fs.unlink(req.file.path, () => {});

            return res.status(403).json({
                success: false,
                message: "You can submit documents only for your own properties"
            });
        }

        const insertSql = `
            INSERT INTO property_documents
            (
                property_id,
                document_name,
                document_number,
                document_path,
                verification_status
            )
            VALUES (?, ?, ?, ?, 'Pending')
        `;

        db.query(
            insertSql,
            [
                propertyId,
                document_name.trim(),
                document_number.trim(),
                req.file.filename
            ],
            (insertError, result) => {

                if (insertError) {
                    fs.unlink(req.file.path, () => {});

                    return errorResponse(
                        res,
                        insertError,
                        "Unable to save property document"
                    );
                }

                // Reset property verification after uploading a new document.
                db.query(
                    `UPDATE properties
                     SET property_verification_status = 'Pending'
                     WHERE property_id = ?`,
                    [propertyId],
                    (statusError) => {

                        if (statusError) {
                            console.error(
                                "Property verification reset error:",
                                statusError
                            );

                            return res.status(500).json({
                                success: false,
                                message: "Document was uploaded, but property verification status could not be updated"
                            });
                        }

                        return res.status(201).json({
                            success: true,
                            message: "Property document uploaded successfully and submitted for admin verification",
                            document_id: result.insertId
                        });
                    }
                );
            }
        );
    }
);
            }
        );

    }
);



// ============================================================
// ADMIN: UPDATE PROPERTY DOCUMENT VERIFICATION STATUS
// ============================================================

app.put(
    "/api/property-documents/:id",
    authenticateAdmin,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);
            const { verification_status, rejection_reason } = req.body;

            const allowedStatuses = [
                "Pending",
                "Verified",
                "Rejected"
            ];

            if (
                !Number.isInteger(documentId) ||
                documentId <= 0 ||
                !allowedStatuses.includes(verification_status)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid document ID or verification status"
                });
            }

            if (
                verification_status === "Rejected" &&
                (
                    typeof rejection_reason !== "string" ||
                    !rejection_reason.trim()
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Rejection reason is required"
                });
            }

            // Find the document and linked property
            const [documents] = await db.promise().query(
                `SELECT property_id
                 FROM property_documents
                 WHERE document_id = ?
                 LIMIT 1`,
                [documentId]
            );

            if (!documents.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property document not found"
                });
            }

            const propertyId = documents[0].property_id;

            // Update the individual document
            await db.promise().query(
                `UPDATE property_documents
                 SET
                    verification_status = ?,
                    rejection_reason = ?,
                    verified_at = CASE
                        WHEN ? = 'Verified'
                        THEN CURRENT_TIMESTAMP
                        ELSE NULL
                    END
                 WHERE document_id = ?`,
                [
                    verification_status,
                    verification_status === "Rejected"
                        ? rejection_reason.trim()
                        : null,
                    verification_status,
                    documentId
                ]
            );

            // Get property category, purpose and plan details
            const [properties] = await db.promise().query(
                `SELECT
                    property_category,
                    listing_purpose,
                    floor_plan_path,
                    floor_plan_status,
                    site_plan_path,
                    site_plan_status
                 FROM properties
                 WHERE property_id = ?
                 LIMIT 1`,
                [propertyId]
            );

            if (!properties.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property not found"
                });
            }

            const property = properties[0];

            // Check all ownership documents
            const [documentSummary] = await db.promise().query(
                `SELECT
                    COUNT(*) AS total_documents,

                    SUM(
                        CASE
                            WHEN verification_status = 'Verified'
                            THEN 1 ELSE 0
                        END
                    ) AS verified_documents,

                    SUM(
                        CASE
                            WHEN verification_status = 'Rejected'
                            THEN 1 ELSE 0
                        END
                    ) AS rejected_documents,

                    SUM(
                        CASE
                            WHEN LOWER(COALESCE(document_name, ''))
                                LIKE '%sale deed%'
                              OR LOWER(COALESCE(document_name, ''))
                                LIKE '%title deed%'
                            THEN 1 ELSE 0
                        END
                    ) AS ownership_proof_documents,

                    SUM(
                        CASE
                            WHEN (
                                LOWER(COALESCE(document_name, ''))
                                    LIKE '%sale deed%'
                                OR LOWER(COALESCE(document_name, ''))
                                    LIKE '%title deed%'
                            )
                            AND verification_status = 'Verified'
                            THEN 1 ELSE 0
                        END
                    ) AS verified_ownership_proof

                 FROM property_documents
                 WHERE property_id = ?`,
                [propertyId]
            );

            const summary = documentSummary[0];

            const totalDocuments =
                Number(summary.total_documents || 0);

            const verifiedDocuments =
                Number(summary.verified_documents || 0);

            const rejectedDocuments =
                Number(summary.rejected_documents || 0);

            const hasOwnershipProof =
                Number(summary.ownership_proof_documents || 0) > 0;

            const ownershipProofVerified =
                Number(summary.verified_ownership_proof || 0) > 0;

            const allDocumentsVerified =
                totalDocuments > 0 &&
                totalDocuments === verifiedDocuments;

            // Determine the applicable plan requirement
            let planRequired = false;
            let planUploaded = false;
            let planStatus = "Not Required";

            if (
                property.property_category === "Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                planUploaded = Boolean(property.floor_plan_path);
                planStatus = property.floor_plan_status;
            } else if (
                property.property_category === "Non-Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                planUploaded = Boolean(property.site_plan_path);
                planStatus = property.site_plan_status;
            } else if (
                property.property_category === "Built" &&
                property.listing_purpose === "Rent" &&
                property.floor_plan_path
            ) {
                // For rental properties, floor plan is required
                // only when one has been uploaded.
                planRequired = true;
                planUploaded = true;
                planStatus = property.floor_plan_status;
            }

            // Calculate overall verification status
            let propertyStatus = "Pending";

            if (
                rejectedDocuments > 0 ||
                (planRequired && planStatus === "Rejected")
            ) {
                propertyStatus = "Rejected";
            } else if (
                hasOwnershipProof &&
                ownershipProofVerified &&
                allDocumentsVerified &&
                (
                    !planRequired ||
                    (planUploaded && planStatus === "Verified")
                )
            ) {
                propertyStatus = "Verified";
            }

            // Save overall property verification status
            await db.promise().query(
                `UPDATE properties
                 SET property_verification_status = ?
                 WHERE property_id = ?`,
                [propertyStatus, propertyId]
            );

            return res.json({
                success: true,
                message: "Document verification status updated successfully",
                property_verification_status: propertyStatus
            });

        } catch (err) {
            console.error(
                "Property document verification error:",
                err
            );

            return res.status(500).json({
                success: false,
                message: "Unable to update document verification status"
            });
        }
    }
);


// BUYER: ONE-TIME CIBIL SCORE CHECK
app.post("/api/cibil", authenticateToken, async (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can check CIBIL scores"
        });
    }

    const score = Number(req.body.cibil_score);

    if (
        !Number.isInteger(score) ||
        score < 300 || score > 900
    ) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid CIBIL score between 300 and 900"
        });
    }

    let connection;

    try {

        connection = await db.promise().getConnection();
        await connection.beginTransaction();

        // FIND AND LOCK BUYER RECORD
        const [buyers] = await connection.query(
            `SELECT buyer_id
             FROM buyers
             WHERE email = ?
             LIMIT 1
             FOR UPDATE`,
            [req.user.email]
        );

        if (!buyers.length) {
            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "Buyer record not found"
            });
        }

        const buyerId = buyers[0].buyer_id;

        // CHECK WHETHER BUYER HAS ALREADY CHECKED CIBIL
        const [existingRecords] = await connection.query(
            `SELECT cibil_score, check_status, checked_at
             FROM cibil_checks
             WHERE buyer_id = ?
             ORDER BY checked_at DESC
             LIMIT 1`,
            [buyerId]
        );

        let finalScore;
        let checkStatus;
        let alreadyChecked = false;

        if (existingRecords.length > 0) {

            // USE EXISTING SCORE - DO NOT INSERT AGAIN
            finalScore = Number(existingRecords[0].cibil_score);
            checkStatus = existingRecords[0].check_status;
            alreadyChecked = true;

        } else {

            // SAVE FIRST CIBIL CHECK
            finalScore = score;

            if (finalScore >= 750) {
                checkStatus = "Good";
            } else if (finalScore >= 650) {
                checkStatus = "Average";
            } else {
                checkStatus = "Needs Improvement";
            }

            await connection.query(
                `INSERT INTO cibil_checks
                 (buyer_id, cibil_score, check_status)
                 VALUES (?, ?, ?)`,
                [buyerId, finalScore, checkStatus]
            );
        }

        await connection.commit();

        // CALCULATE LOAN ELIGIBILITY
        let eligible = true;
        let reviewRequired = false;
        let eligibilityStatus;
        let message;

        if (finalScore < 650) {

            eligible = false;
            eligibilityStatus = "Not Eligible";

            message =
                `Your CIBIL score is ${finalScore}. ` +
                "A minimum score of 650 is required for a property loan.";

        } else if (finalScore < 700) {

            reviewRequired = true;
            eligibilityStatus = "Additional Admin Review";

            message =
                `Your CIBIL score is ${finalScore}. ` +
                "You may apply for a loan, but additional admin review is required.";

        } else {

            eligibilityStatus = "Eligible to Apply";

            message =
                `Your CIBIL score is ${finalScore}. ` +
                "You are eligible to apply for a property loan, subject to admin approval.";
        }

        if (alreadyChecked) {
            message = "You have already completed your one-time CIBIL check. " + message;
        }

        return res.status(200).json({
            success: true,
            already_checked: alreadyChecked,
            cibil_score: finalScore,
            check_status: checkStatus,
            eligible: eligible,
            review_required: reviewRequired,
            eligibility_status: eligibilityStatus,
            message: message
        });

    } catch (err) {

        if (connection) {
            await connection.rollback();
        }

        console.error("CIBIL check error:", err);

        return errorResponse(
            res,
            err,
            "Unable to complete CIBIL check"
        );

    } finally {

        if (connection) {
            connection.release();
        }

    }

});

// ADMIN: VIEW ALL CIBIL SCORE RECORDS
app.get("/api/cibil", authenticateAdmin, (req, res) => {

    runQuery(
        res,
        `SELECT
            c.*,
            b.name AS buyer_name,
            b.email
         FROM cibil_checks c
         LEFT JOIN buyers b
            ON c.buyer_id = b.buyer_id
         ORDER BY c.cibil_id DESC`,
        [],
        "Unable to load CIBIL records"
    );

});
// ============================================================
// MODULE 8: PROPERTY LOAN APPLICATIONS
// ============================================================

// ADMIN: VIEW ALL LOAN APPLICATIONS
// ADMIN: VIEW ALL LOAN APPLICATIONS

app.get("/api/loans", authenticateAdmin, (req, res) => {

    runQuery(
        res,
        "SELECT * FROM loan_applications ORDER BY loan_id DESC",
        [],
        "Unable to load loan applications"
    );

});


// BUYER: VIEW ONLY OWN LOAN APPLICATIONS
app.get("/api/buyer/my-loans", authenticateToken, (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can view their loan applications"
        });
    }

    runQuery(
        res,
        `SELECT * FROM loan_applications
         WHERE user_id = ?
         ORDER BY loan_id DESC`,
        [req.user.user_id],
        "Unable to load your loan applications"
    );

});




// BUYER: SUBMIT PROPERTY LOAN APPLICATION
app.post("/api/loans", authenticateToken, async (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can apply for property loans"
        });
    }

    try {

        const {
            property_id,
            applicant_name,
            email,
            phone,
            requested_loan,
            loan_tenure,
            employment_type,
            monthly_income
        } = req.body;

        const propertyId = Number(property_id);
        const amount = Number(requested_loan);
        const tenure = Number(loan_tenure);
        const income = Number(monthly_income);

        // Validate applicant details
        if (
            typeof applicant_name !== "string" || !applicant_name.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof phone !== "string" || !/^[0-9]{10}$/.test(phone) ||
            typeof employment_type !== "string" || !employment_type.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid applicant details"
            });
        }

        // Validate numeric details
        if (
            !Number.isInteger(propertyId) || propertyId <= 0 ||
            !Number.isFinite(amount) || amount <= 0 ||
            !Number.isInteger(tenure) || tenure < 1 || tenure > 40 ||
            !Number.isFinite(income) || income <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid property, loan and income details"
            });
        }

        // FIND BUYER
        const [buyers] = await db.promise().query(
            `SELECT buyer_id
             FROM buyers
             WHERE email = ?
             LIMIT 1`,
            [req.user.email]
        );

        if (buyers.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Buyer profile not found"
            });
        }

        const buyerId = buyers[0].buyer_id;

        // GET LATEST CIBIL SCORE
        const [cibilRecords] = await db.promise().query(
            `SELECT cibil_score
             FROM cibil_checks
             WHERE buyer_id = ?
             ORDER BY checked_at DESC
             LIMIT 1`,
            [buyerId]
        );

        if (
            cibilRecords.length === 0 ||
            cibilRecords[0].cibil_score === null
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete your CIBIL score check before applying for a loan."
            });
        }

        const cibilScore = Number(cibilRecords[0].cibil_score);

        if (
            !Number.isInteger(cibilScore) ||
            cibilScore < 300 ||
            cibilScore > 900
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid CIBIL score. Please contact the administrator."
            });
        }

        // LOW CIBIL SCORE: LOAN NOT ELIGIBLE
        if (cibilScore < 650) {
            return res.status(403).json({
                success: false,
                eligible: false,
                cibil_score: cibilScore,
                message: `Your CIBIL score is ${cibilScore}. A minimum score of 650 is required for a property loan. Your application cannot be submitted.`
            });
        }

        // GET ACTUAL PROPERTY PRICE
        const [properties] = await db.promise().query(
            `SELECT property_id, price, status
             FROM properties
             WHERE property_id = ?`,
            [propertyId]
        );

        if (properties.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Selected property was not found"
            });
        }

        const propertyPrice = Number(properties[0].price);

        if (
            !Number.isFinite(propertyPrice) ||
            propertyPrice <= 0 ||
            amount > propertyPrice
        ) {
            return res.status(400).json({
                success: false,
                message: "Requested loan cannot exceed the property price"
            });
        }

        // SAVE LOAN APPLICATION
        const [result] = await db.promise().query(
            `INSERT INTO loan_applications
            (
                applicant_name,
                email,
                phone,
                property_price,
                requested_loan,
                loan_tenure,
                employment_type,
                monthly_income,
                status,
                user_id,
                property_id
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?)`,
            [
                applicant_name.trim(),
                email.trim(),
                phone,
                propertyPrice,
                amount,
                tenure,
                employment_type.trim(),
                income,
                req.user.user_id,
                propertyId
            ]
        );

        // 650–699: Additional admin review
        if (cibilScore < 700) {
            return res.status(201).json({
                success: true,
                eligible: true,
                review_required: true,
                cibil_score: cibilScore,
                message: "Loan application submitted. Your CIBIL score requires additional admin review.",
                loan_id: result.insertId
            });
        }

        // 700 AND ABOVE: NORMAL ADMIN APPROVAL
        return res.status(201).json({
            success: true,
            eligible: true,
            review_required: false,
            cibil_score: cibilScore,
            message: "Loan application submitted successfully. Waiting for admin approval.",
            loan_id: result.insertId
        });

    } catch (err) {

        console.error("Loan application error:", err);

        return errorResponse(
            res,
            err,
            "Unable to save loan application"
        );

    }

});

// ADMIN: UPDATE LOAN APPLICATION STATUS
app.put("/api/loans/:id/status", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;

    const allowed = ["Pending", "Approved", "Rejected"];

    if (!validId(id) || !allowed.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid loan ID or application status"
        });
    }

    db.query(
        "UPDATE loan_applications SET status = ? WHERE loan_id = ?",
        [status, id],

        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to update loan application"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Loan application not found"
                });
            }

            res.json({
                success: true,
                message: "Loan application status updated successfully"
            });

        }
    );

});

// ============================================================
// MODULE 9: LOAN MANAGEMENT
// ============================================================

// BUYER: SUBMIT PROPERTY LOAN APPLICATION
app.post("/api/loans", authenticateToken, (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can apply for property loans"
        });
    }

    const {
        property_id,
        applicant_name,
        email,
        phone,
        requested_loan,
        loan_tenure,
        employment_type,
        monthly_income
    } = req.body;

    const propertyId = Number(property_id);
    const amount = Number(requested_loan);
    const tenure = Number(loan_tenure);
    const income = Number(monthly_income);

    if (
        !validId(propertyId) ||
        typeof applicant_name !== "string" || !applicant_name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof phone !== "string" || !/^[0-9]{10}$/.test(phone) ||
        typeof employment_type !== "string" || !employment_type.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid applicant and property details"
        });
    }

    if (
        !Number.isFinite(amount) || amount <= 0 ||
        !Number.isInteger(tenure) || tenure < 1 || tenure > 40 ||
        !Number.isFinite(income) || income <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid loan and income details"
        });
    }

    // VERIFY SELECTED PROPERTY
    db.query(
        "SELECT price, status FROM properties WHERE property_id = ?",
        [propertyId],
        (err, properties) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to verify selected property"
                );
            }

            if (!properties.length) {
                return res.status(404).json({
                    success: false,
                    message: "Selected property was not found"
                });
            }

            const property = properties[0];
            const price = Number(property.price);

            if (
                String(property.status).toLowerCase() !== "available"
            ) {
                return res.status(400).json({
                    success: false,
                    message: "This property is not available for purchase"
                });
            }

            if (
                !Number.isFinite(price) ||
                price <= 0 ||
                amount > price
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Requested loan cannot exceed the property price"
                });
            }

            // SAVE LOAN APPLICATION
            db.query(
                `INSERT INTO loan_applications
                 (
                    applicant_name,
                    email,
                    phone,
                    property_price,
                    requested_loan,
                    loan_tenure,
                    employment_type,
                    monthly_income,
                    status,
                    user_id,
                    property_id
                 )
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?)`,

                [
                    applicant_name.trim(),
                    email.trim(),
                    phone,
                    price,
                    amount,
                    tenure,
                    employment_type.trim(),
                    income,
                    req.user.user_id,
                    propertyId
                ],

                (err, result) => {

                    if (err) {
                        return errorResponse(
                            res,
                            err,
                            "Unable to save loan application"
                        );
                    }

                    res.status(201).json({
                        success: true,
                        message: "Loan application submitted successfully",
                        loan_id: result.insertId
                    });

                }
            );

        }
    );

});

// ============================================================
// MODULE 10: PAYMENT MANAGEMENT
// ============================================================

// ADMIN: VIEW ALL PAYMENTS
app.get("/api/payments", authenticateAdmin, (req, res) => {

    runQuery(
        res,
        `SELECT
            p.*,
            b.name AS buyer_name,
            pr.title AS property_title
         FROM payments p
         LEFT JOIN buyers b
            ON p.buyer_id = b.buyer_id
         LEFT JOIN properties pr
            ON p.property_id = pr.property_id
         ORDER BY p.payment_id DESC`,
        [],
        "Unable to load payments"
    );

});


// BUYER: VIEW OWN PAYMENT HISTORY
app.get("/api/buyer/payments", authenticateToken, (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Buyer access only"
        });
    }

    db.query(
        `SELECT
            p.*,
            pr.title AS property_title
         FROM payments p
         LEFT JOIN properties pr
            ON p.property_id = pr.property_id
         INNER JOIN buyers b
            ON p.buyer_id = b.buyer_id
         WHERE b.email = ?
         ORDER BY p.payment_id DESC`,
        [req.user.email],
        (err, results) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to load your payment history"
                );
            }

            res.json({
                success: true,
                payments: results
            });
        }
    );

});



// BUYER: SUBMIT PROPERTY PAYMENT
app.post("/api/payments", authenticateToken, (req, res) => {

    if (req.user.role !== "buyer") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can submit payments"
        });
    }

    const { property_id, payment_type, amount } = req.body;

    const propertyId = Number(property_id);
    const paymentAmount = Number(amount);

    if (
        !Number.isInteger(propertyId) ||
        propertyId <= 0 ||
        !Number.isFinite(paymentAmount) ||
        paymentAmount <= 0 ||
        !["Full Payment", "Token Advance"].includes(payment_type)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid payment details"
        });
    }

    db.query(
        "SELECT buyer_id FROM buyers WHERE email = ? LIMIT 1",
        [req.user.email],
        (buyerError, buyerRows) => {

            if (buyerError) {
                return errorResponse(res, buyerError, "Unable to find buyer");
            }

            if (!buyerRows.length) {
                return res.status(404).json({
                    success: false,
                    message: "Buyer profile not found"
                });
            }

            const buyerId = buyerRows[0].buyer_id;

            db.query(
                `SELECT property_id, price, status, buyer_id
                 FROM properties
                 WHERE property_id = ?
                 LIMIT 1`,
                [propertyId],
                (propertyError, propertyRows) => {

                    if (propertyError) {
                        return errorResponse(res, propertyError, "Unable to check property");
                    }

                    if (!propertyRows.length) {
                        return res.status(404).json({
                            success: false,
                            message: "Property not found"
                        });
                    }

                    const property = propertyRows[0];
                    const propertyPrice = Number(property.price);

                    if (
                        !Number.isFinite(propertyPrice) ||
                        propertyPrice <= 0
                    ) {
                        return res.status(400).json({
                            success: false,
                            message: "Invalid property price"
                        });
                    }

                    if (
                        property.status !== "Available" ||
                        (
                            property.buyer_id !== null &&
                            Number(property.buyer_id) !== buyerId
                        )
                    ) {
                        return res.status(400).json({
                            success: false,
                            message: "This property is not available for payment"
                        });
                    }

                    let buyerCommission = 0;
                    let sellerCommission = 0;
                    let adminShare = 0;
                    let brokerShare = 0;

                    if (payment_type === "Full Payment") {

                        // Buyer commission: 1%
                        buyerCommission = Number(
                            (propertyPrice * 0.01).toFixed(2)
                        );

                        // Seller commission: 1%
                        // Deducted from original property price
                        sellerCommission = Number(
                            (propertyPrice * 0.01).toFixed(2)
                        );

                        // Total commission pool: 2%
                        const totalCommission = Number(
                            (buyerCommission + sellerCommission).toFixed(2)
                        );

                        // Admin receives 10% of total commission
                        adminShare = Number(
                            (totalCommission * 0.10).toFixed(2)
                        );

                        // Broker receives remaining 90%
                        brokerShare = Number(
                            (totalCommission - adminShare).toFixed(2)
                        );

                        // IMPORTANT:
                        // Buyer pays property price + ONLY buyer's 1%
                        const expectedAmount = Number(
                            (propertyPrice + buyerCommission).toFixed(2)
                        );

                        if (Math.abs(paymentAmount - expectedAmount) > 0.01) {
                            return res.status(400).json({
                                success: false,
                                message: "Full payment must include property price and 1% buyer commission only."
                            });
                        }
                    }

                    if (
                        payment_type === "Token Advance" &&
                        paymentAmount > propertyPrice
                    ) {
                        return res.status(400).json({
                            success: false,
                            message: "Token advance cannot exceed property price"
                        });
                    }

                    db.query(
                        `SELECT payment_id
                         FROM payments
                         WHERE buyer_id = ?
                         AND property_id = ?
                         AND payment_type = ?
                         AND payment_status IN ('Pending', 'Completed')
                         LIMIT 1`,
                        [buyerId, propertyId, payment_type],
                        (duplicateError, duplicateRows) => {

                            if (duplicateError) {
                                return errorResponse(
                                    res,
                                    duplicateError,
                                    "Unable to check existing payment"
                                );
                            }

                            if (duplicateRows.length) {
                                return res.status(409).json({
                                    success: false,
                                    message: "You have already submitted this payment type for this property."
                                });
                            }

                            db.query(
                                `INSERT INTO payments
                                (
                                    buyer_id,
                                    property_id,
                                    payment_type,
                                    amount,
                                    buyer_commission,
                                    seller_commission,
                                    admin_share,
                                    broker_share,
                                    payment_status
                                )
                                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
                                [
                                    buyerId,
                                    propertyId,
                                    payment_type,
                                    paymentAmount,
                                    buyerCommission,
                                    sellerCommission,
                                    adminShare,
                                    brokerShare
                                ],
                                (paymentError, result) => {

                                    if (paymentError) {
                                        return errorResponse(
                                            res,
                                            paymentError,
                                            "Unable to save payment"
                                        );
                                    }

                                    return res.status(201).json({
                                        success: true,
                                        message: "Payment request recorded successfully",
                                        payment_id: result.insertId,
                                        payment_status: "Pending",
                                        amount: paymentAmount,
                                        buyer_commission: buyerCommission,
                                        seller_commission: sellerCommission,
                                        admin_share: adminShare,
                                        broker_share: brokerShare,
                                        note: "Simulated academic payment only. No actual money has been transferred."
                                    });
                                }
                            );
                        }
                    );
                }
            );
        }
    );
});

// ADMIN: UPDATE PAYMENT STATUS
app.put("/api/payments/:id/status", authenticateAdmin, (req, res) => {

    const paymentId = Number(req.params.id);
    const { status: payment_status } = req.body;

    const allowedStatuses = ["Pending", "Completed", "Failed"];

    if (
        !validId(paymentId) ||
        !allowedStatuses.includes(payment_status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid payment ID or status"
        });
    }

    db.query(
        "UPDATE payments SET payment_status = ? WHERE payment_id = ?",
        [payment_status, paymentId],
        (err, result) => {

            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to update payment status"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Payment not found"
                });
            }

            res.json({
                success: true,
                message: "Payment status updated successfully"
            });
        }
    );

});

/* ============================================================
   MODULE 13: SETTLEMENT MANAGEMENT
   ============================================================ */

// ADMIN: VIEW ALL SETTLEMENTS
app.get("/api/settlements", authenticateAdmin, (req, res) => {

    const sql = `
        SELECT
            s.*,
            p.payment_type,
            p.payment_status,
            b.name AS buyer_name,
            se.name AS seller_name,
            br.name AS broker_name,
            pr.title AS property_title

        FROM settlements s

        LEFT JOIN payments p
            ON s.payment_id = p.payment_id

        LEFT JOIN buyers b
            ON s.buyer_id = b.buyer_id

        LEFT JOIN sellers se
            ON s.seller_id = se.seller_id

        LEFT JOIN brokers br
            ON s.broker_id = br.broker_id

        LEFT JOIN properties pr
            ON s.property_id = pr.property_id

        ORDER BY s.settlement_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return errorResponse(res, err, "Unable to load settlements");
        }

        res.json({
            success: true,
            settlements: results
        });
    });
});


// ADMIN: GENERATE SETTLEMENT FROM COMPLETED FULL PAYMENT
app.post(
    "/api/settlements/generate/:paymentId",
    authenticateAdmin,
    (req, res) => {

        const paymentId = Number(req.params.paymentId);

        if (!Number.isInteger(paymentId) || paymentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment ID"
            });
        }

        const sql = `
            SELECT
                p.payment_id,
                p.loan_id,
                p.buyer_id,
                p.property_id,
                p.payment_type,
                p.amount,
                p.payment_status,
                p.buyer_commission,
                p.seller_commission,
                p.admin_share,
                p.broker_share,

                pr.price AS property_price,
                pr.seller_id,
                pr.broker_id

            FROM payments p

            INNER JOIN properties pr
                ON p.property_id = pr.property_id

            WHERE p.payment_id = ?
            LIMIT 1
        `;

        db.query(sql, [paymentId], (err, rows) => {

            if (err) {
                return errorResponse(res, err, "Unable to check payment");
            }

            if (!rows.length) {
                return res.status(404).json({
                    success: false,
                    message: "Payment or property not found"
                });
            }

            const payment = rows[0];

            if (
                payment.payment_type !== "Full Payment" ||
                payment.payment_status !== "Completed"
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Only completed Full Payments are eligible for settlement"
                });
            }

            const propertyPrice = Number(payment.property_price);
            const buyerCommission = Number(payment.buyer_commission || 0);
            const sellerCommission = Number(payment.seller_commission || 0);
            const totalCommission = buyerCommission + sellerCommission;
            const adminShare = Number(payment.admin_share || 0);
            const brokerShare = Number(payment.broker_share || 0);
            const sellerPayout = propertyPrice - sellerCommission;

            if (
                !Number.isFinite(propertyPrice) ||
                propertyPrice <= 0 ||
                sellerPayout < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid property or settlement amounts"
                });
            }

            const insertSql = `
                INSERT INTO settlements (
                    payment_id,
                    loan_id,
                    property_id,
                    buyer_id,
                    seller_id,
                    broker_id,
                    property_price,
                    payment_amount,
                    buyer_commission,
                    seller_commission,
                    total_commission,
                    admin_share,
                    broker_share,
                    seller_payout,
                    settlement_status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
            `;

            const values = [
                payment.payment_id,
                payment.loan_id,
                payment.property_id,
                payment.buyer_id,
                payment.seller_id,
                payment.broker_id,
                propertyPrice,
                Number(payment.amount || 0),
                buyerCommission,
                sellerCommission,
                totalCommission,
                adminShare,
                brokerShare,
                sellerPayout
            ];

            db.query(insertSql, values, (insertError, result) => {

                if (insertError) {

                    if (insertError.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({
                            success: false,
                            message: "Settlement already exists for this payment"
                        });
                    }

                    return errorResponse(
                        res,
                        insertError,
                        "Unable to generate settlement"
                    );
                }

                res.status(201).json({
                    success: true,
                    message: "Settlement generated successfully",
                    settlement_id: result.insertId
                });
            });
        });
    }
);

// ADMIN: UPDATE SETTLEMENT STATUS
app.put(
    "/api/settlements/:id/status",
    authenticateAdmin,
    async (req, res) => {

        const settlementId = Number(req.params.id);
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Completed",
            "Failed"
        ];

        if (
            !Number.isInteger(settlementId) ||
            settlementId <= 0 ||
            !allowedStatuses.includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid settlement ID or status"
            });
        }

        let connection;

        try {
            connection = await db.promise().getConnection();

            await connection.beginTransaction();

            // Find the property connected to this settlement
            const [settlements] = await connection.query(
                `SELECT property_id
                 FROM settlements
                 WHERE settlement_id = ?
                 FOR UPDATE`,
                [settlementId]
            );

            if (!settlements.length) {
                await connection.rollback();

                return res.status(404).json({
                    success: false,
                    message: "Settlement not found"
                });
            }

            const propertyId = settlements[0].property_id;

            // Update settlement status
            await connection.query(
                `UPDATE settlements
                 SET settlement_status = ?,
                     settled_at = CASE
                         WHEN ? = 'Completed'
                         THEN CURRENT_TIMESTAMP
                         ELSE NULL
                     END
                 WHERE settlement_id = ?`,
                [status, status, settlementId]
            );

            // Mark property as Sold only after settlement completion
            if (status === "Completed") {

                await connection.query(
                    `UPDATE properties
                     SET status = 'Sold'
                     WHERE property_id = ?`,
                    [propertyId]
                );

            }

            await connection.commit();

            return res.json({
                success: true,
                message: status === "Completed"
                    ? "Settlement completed and property marked as Sold"
                    : "Settlement status updated successfully"
            });

        } catch (err) {

            if (connection) {
                await connection.rollback();
            }

            console.error("SETTLEMENT UPDATE ERROR:", err);

            return errorResponse(
                res,
                err,
                "Unable to update settlement status"
            );

        } finally {

            if (connection) {
                connection.release();
            }

        }
    }
);


// BUYER / SELLER / BROKER: VIEW OWN SETTLEMENTS
app.get("/api/settlements/my", authenticateToken, (req, res) => {

    const userId = req.user.user_id;
    const role = req.user.role;

    if (!validId(Number(userId))) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID"
        });
    }

    let sql;
    let queryValue;

    if (role === "buyer") {

        sql = `
            SELECT
                s.settlement_id,
                s.payment_id,
                s.property_id,
                s.property_price,
                s.payment_amount,
                s.buyer_commission,
                s.settlement_status,
                s.created_at,
                s.settled_at,
                pr.title AS property_title
            FROM settlements s
            INNER JOIN buyers b
                ON s.buyer_id = b.buyer_id
            LEFT JOIN properties pr
                ON s.property_id = pr.property_id
            WHERE LOWER(b.email) = LOWER(?)
            ORDER BY s.settlement_id DESC
        `;

        queryValue = req.user.email;

    } else if (role === "seller") {

        sql = `
            SELECT
                s.settlement_id,
                s.payment_id,
                s.property_id,
                s.property_price,
                s.seller_commission,
                s.seller_payout,
                s.settlement_status,
                s.created_at,
                s.settled_at,
                pr.title AS property_title
            FROM settlements s
            INNER JOIN sellers se
                ON s.seller_id = se.seller_id
            LEFT JOIN properties pr
                ON s.property_id = pr.property_id
            WHERE se.user_id = ?
            ORDER BY s.settlement_id DESC
        `;

        queryValue = userId;

    } else if (role === "broker") {

        sql = `
            SELECT
                s.settlement_id,
                s.payment_id,
                s.property_id,
                s.property_price,
                s.broker_share,
                s.settlement_status,
                s.created_at,
                s.settled_at,
                pr.title AS property_title
            FROM settlements s
            INNER JOIN brokers br
                ON s.broker_id = br.broker_id
            LEFT JOIN properties pr
                ON s.property_id = pr.property_id
            WHERE LOWER(br.email) = LOWER(?)
            ORDER BY s.settlement_id DESC
        `;

        queryValue = req.user.email;

    } else {

        return res.status(403).json({
            success: false,
            message: "Access denied"
        });
    }

    if (!queryValue) {
        return res.status(400).json({
            success: false,
            message: "Login email or user ID is missing."
        });
    }

    db.query(sql, [queryValue], (err, results) => {

        if (err) {
            console.error("SETTLEMENT API ERROR:", err);

            return errorResponse(
                res,
                err,
                "Unable to load your settlements"
            );
        }

        return res.json({
            success: true,
            settlements: results
        });
    });
});

/* =========================================
   REPORTS & ANALYTICS - ADMIN SUMMARY API
========================================= */

app.get("/api/admin/reports/summary", authenticateAdmin, async (req, res) => {
    try {
        const connection = db.promise();

        const [
            [users],
            [properties],
            [loans],
            [payments],
            [settlements],
            [monthlyPayments]
        ] = await Promise.all([

            connection.query(`
                SELECT
                    (SELECT COUNT(*) FROM buyers) AS buyers,
                    (SELECT COUNT(*) FROM sellers) AS sellers,
                    (SELECT COUNT(*) FROM brokers) AS brokers
            `),

            connection.query(`
                SELECT
                    COUNT(*) AS total,
                    SUM(LOWER(status) = 'available') AS available,
                    SUM(LOWER(status) = 'sold') AS sold,
                    SUM(LOWER(status) = 'pending') AS pending,
                    COALESCE(SUM(price), 0) AS total_property_value
                FROM properties
            `),

            connection.query(`
                SELECT
                    COUNT(*) AS total,
                    SUM(LOWER(status) = 'pending') AS pending,
                    SUM(LOWER(status) = 'approved') AS approved,
                    SUM(LOWER(status) = 'rejected') AS rejected,
                    COALESCE(SUM(requested_loan), 0) AS requested_amount
                FROM loan_applications
            `),

            connection.query(`
                SELECT
                    COUNT(*) AS total,
                    SUM(LOWER(payment_status) = 'completed') AS completed,
                    SUM(LOWER(payment_status) = 'pending') AS pending,
                    SUM(LOWER(payment_status) = 'failed') AS failed,
                    COALESCE(SUM(
                        CASE WHEN LOWER(payment_status) = 'completed'
                        THEN amount ELSE 0 END
                    ), 0) AS completed_amount,
                    COALESCE(SUM(
                        CASE WHEN LOWER(payment_status) = 'completed'
                        THEN buyer_commission ELSE 0 END
                    ), 0) AS buyer_commission,
                    COALESCE(SUM(
                        CASE WHEN LOWER(payment_status) = 'completed'
                        THEN seller_commission ELSE 0 END
                    ), 0) AS seller_commission,
                    COALESCE(SUM(
                        CASE WHEN LOWER(payment_status) = 'completed'
                        THEN admin_share ELSE 0 END
                    ), 0) AS admin_earnings,
                    COALESCE(SUM(
                        CASE WHEN LOWER(payment_status) = 'completed'
                        THEN broker_share ELSE 0 END
                    ), 0) AS broker_earnings
                FROM payments
            `),

            connection.query(`
                SELECT
                    COUNT(*) AS total,
                    SUM(LOWER(settlement_status) = 'pending') AS pending,
                    SUM(LOWER(settlement_status) = 'processing') AS processing,
                    SUM(LOWER(settlement_status) = 'completed') AS completed,
                    SUM(LOWER(settlement_status) = 'failed') AS failed,
                    COALESCE(SUM(
                        CASE WHEN LOWER(settlement_status) = 'completed'
                        THEN seller_payout ELSE 0 END
                    ), 0) AS completed_seller_payout
                FROM settlements
            `),

            connection.query(`
                SELECT
                    DATE_FORMAT(payment_date, '%Y-%m') AS month,
                    COUNT(*) AS transactions,
                    COALESCE(SUM(amount), 0) AS total_amount
                FROM payments
                WHERE LOWER(payment_status) = 'completed'
                GROUP BY DATE_FORMAT(payment_date, '%Y-%m')
                ORDER BY month DESC
            `)
        ]);

        res.json({
            success: true,
            reports: {
                users: users[0],
                properties: properties[0],
                loans: loans[0],
                payments: payments[0],
                settlements: settlements[0],
                monthly_payments: monthlyPayments
            }
        });

    } catch (error) {
        console.error("ADMIN REPORTS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to generate reports",
            error: error.message
        });
    }
});

// ============================================================
// REPORTS
// ============================================================

app.get("/api/reports", (req, res) => {
    runQuery(
        res,
        "SELECT * FROM reports ORDER BY report_id DESC",
        [],
        "Unable to load reports"
    );
});

app.post("/api/reports", (req, res) => {
    const { report_type, description } = req.body;

    if (typeof report_type !== "string" || !report_type.trim()) {
        return res.status(400).json({
            success: false,
            message: "Report type is required"
        });
    }

    db.query(
        "INSERT INTO reports (report_type, description) VALUES (?, ?)",
        [report_type.trim(), description?.trim() || null],
        (err, result) => {
            if (err) return errorResponse(res, err, "Unable to save report");

            res.status(201).json({
                success: true,
                message: "Report created successfully",
                report_id: result.insertId
            });
        }
    );
});

// ============================================================
// DASHBOARD STATISTICS
// ============================================================

app.get("/api/dashboard/stats", (req, res) => {
    const queries = {
        buyers: "SELECT COUNT(*) AS total FROM buyers",
        sellers: "SELECT COUNT(*) AS total FROM sellers",
        brokers: "SELECT COUNT(*) AS total FROM brokers",
        properties: "SELECT COUNT(*) AS total FROM properties",
        documents: "SELECT COUNT(*) AS total FROM property_documents",
        cibil_checks: "SELECT COUNT(*) AS total FROM cibil_checks",
        loan_applications: "SELECT COUNT(*) AS total FROM loan_applications",
        loans: "SELECT COUNT(*) AS total FROM loans",
        payments: "SELECT COUNT(*) AS total FROM payments",
        reports: "SELECT COUNT(*) AS total FROM reports"
    };

    const entries = Object.entries(queries);
    const stats = {};
    let completed = 0;
    let failed = false;

    entries.forEach(([key, sql]) => {
        db.query(sql, (err, results) => {
            if (failed) return;

            if (err) {
                failed = true;
                return errorResponse(
                    res, err, "Unable to load dashboard statistics"
                );
            }

            stats[key] = results[0].total;
            completed++;

            if (completed === entries.length) {
                res.json({
                    success: true,
                    statistics: stats
                });
            }
        });
    });
});

// ============================================================
// MODULE 11: USER AUTHENTICATION
// ============================================================

// USER REGISTRATION

app.post("/api/auth/register", async (req, res) => {
    const { full_name, phone, email, password, role } = req.body;
    const allowedRoles = ["buyer", "seller", "broker"];

    if (
        typeof full_name !== "string" || !full_name.trim() ||
        typeof phone !== "string" ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password ||
        !allowedRoles.includes(role)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid registration details"
        });
    }

    const cleanName = full_name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (
        cleanName.length > 150 ||
        !/^[0-9]{10}$/.test(cleanPhone) ||
        cleanEmail.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
        password.length < 8
    ) {
        return res.status(400).json({
            success: false,
            message: "Check your name, phone, email or password"
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.getConnection((connectionError, connection) => {
            if (connectionError) {
                return errorResponse(
                    res, connectionError, "Database connection failed"
                );
            }

           connection.beginTransaction((transactionError) => {

    if (transactionError) {
        connection.release();
        return errorResponse(res, transactionError, "Registration failed");
    }

    // COMMIT REGISTRATION
    const commitRegistration = () => {

        connection.commit((commitError) => {

            if (commitError) {

                return connection.rollback(() => {
                    connection.release();

                    return errorResponse(
                        res,
                        commitError,
                        "Unable to complete registration"
                    );
                });

            }

            connection.release();

            return res.status(201).json({
                success: true,
                message: "Registration successful. Please login."
            });

        });

    };

    const userSql = `
                    INSERT INTO users
                    (full_name, phone, email, password_hash, role)
                    VALUES (?, ?, ?, ?, ?)
                `;

                connection.query(
                    userSql,
                    [cleanName, cleanPhone, cleanEmail, hashedPassword, role],
                    (userError, userResult) => {
                        if (userError) {
                            return connection.rollback(() => {
                                connection.release();

                                if (userError.code === "ER_DUP_ENTRY") {
                                    return res.status(409).json({
                                        success: false,
                                        message: "This email is already registered"
                                    });
                                }

                                return errorResponse(res, userError, "Registration failed");
                            });
                        }

                        const userId = userResult.insertId;

                        // Create a seller record linked to the login account.
                       
if (role === "seller") {

    const sellerSql = `
        INSERT INTO sellers
        (user_id, name, email, phone)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sellerSql,
        [userId, cleanName, cleanEmail, cleanPhone],
        (sellerError) => {

            if (sellerError) {
                return connection.rollback(() => {
                    connection.release();
                    return errorResponse(
                        res,
                        sellerError,
                        "Unable to create seller record"
                    );
                });
            }

            commitRegistration();
        }
    );

} else if (role === "broker") {

    // Check whether this broker already exists
    const checkBrokerSql = `
        SELECT broker_id
        FROM brokers
        WHERE LOWER(email) = LOWER(?)
        LIMIT 1
    `;

    connection.query(
        checkBrokerSql,
        [cleanEmail],
        (checkError, brokerRows) => {

            if (checkError) {
                return connection.rollback(() => {
                    connection.release();
                    return errorResponse(
                        res,
                        checkError,
                        "Unable to check broker record"
                    );
                });
            }

            if (brokerRows.length > 0) {

                // Update existing broker
                const updateBrokerSql = `
                    UPDATE brokers
                    SET name = ?, phone = ?
                    WHERE broker_id = ?
                `;

                connection.query(
                    updateBrokerSql,
                    [
                        cleanName,
                        cleanPhone,
                        brokerRows[0].broker_id
                    ],
                    (updateError) => {

                        if (updateError) {
                            return connection.rollback(() => {
                                connection.release();
                                return errorResponse(
                                    res,
                                    updateError,
                                    "Unable to update broker record"
                                );
                            });
                        }

                        commitRegistration();
                    }
                );

            } else {

                // Create a new broker
                const insertBrokerSql = `
                    INSERT INTO brokers
                    (name, email, phone)
                    VALUES (?, ?, ?)
                `;

                connection.query(
                    insertBrokerSql,
                    [cleanName, cleanEmail, cleanPhone],
                    (insertError) => {

                        if (insertError) {
                            return connection.rollback(() => {
                                connection.release();
                                return errorResponse(
                                    res,
                                    insertError,
                                    "Unable to create broker record"
                                );
                            });
                        }

                        commitRegistration();
                    }
                );
            }
        }
    );

} else if (role === "buyer") {

    const checkBuyerSql = `
        SELECT buyer_id
        FROM buyers
        WHERE LOWER(email) = LOWER(?)
        LIMIT 1
    `;

    connection.query(checkBuyerSql, [cleanEmail], (checkError, buyerRows) => {

        if (checkError) {
            return connection.rollback(() => {
                connection.release();
                return errorResponse(
                    res,
                    checkError,
                    "Unable to check buyer record"
                );
            });
        }

        if (buyerRows.length > 0) {

            const updateBuyerSql = `
                UPDATE buyers
                SET name = ?, phone = ?
                WHERE buyer_id = ?
            `;

            connection.query(
                updateBuyerSql,
                [cleanName, cleanPhone, buyerRows[0].buyer_id],
                (updateError) => {

                    if (updateError) {
                        return connection.rollback(() => {
                            connection.release();
                            return errorResponse(
                                res,
                                updateError,
                                "Unable to update buyer record"
                            );
                        });
                    }

                    commitRegistration();
                }
            );

        } else {

            const insertBuyerSql = `
                INSERT INTO buyers (name, email, phone)
                VALUES (?, ?, ?)
            `;

            connection.query(
                insertBuyerSql,
                [cleanName, cleanEmail, cleanPhone],
                (insertError) => {

                    if (insertError) {
                        return connection.rollback(() => {
                            connection.release();
                            return errorResponse(
                                res,
                                insertError,
                                "Unable to create buyer record"
                            );
                        });
                    }

                    commitRegistration();
                }
            );
        }
    });

} else {
    commitRegistration();
}

                    }); // Close user query
                });     // Close transaction
            });         // Close database connection

    } catch (err) {
        console.error("Registration error:", err.message);

        return res.status(500).json({
            success: false,
            message: "Unable to complete registration"
        });
    }
});

// USER LOGIN

app.post("/api/auth/login", (req, res) => {
    const { email, password, role } = req.body;
    const allowedRoles = ["buyer", "seller", "broker"];

    if (
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password ||
        typeof role !== "string" || !allowedRoles.includes(role)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter email, password and a valid role"
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    const sql = `
        SELECT user_id, full_name, phone, email, password_hash, role
        FROM users
        WHERE email = ?
        LIMIT 1
    `;

    db.query(sql, [cleanEmail], async (err, results) => {
        if (err) return errorResponse(res, err, "Login failed");

        if (!results.length) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = results[0];

        try {
            const passwordMatches = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!passwordMatches || user.role !== role) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email, password or selected role"
                });
            }

            const token = jwt.sign(
                {
                    user_id: user.user_id,
                    email: user.email,
                    role: user.role
                },
                JWT_SECRET,
                { expiresIn: "60d" }
            );

            return res.json({
                success: true,
                message: "Login successful",
                token,
                user: {
                    user_id: user.user_id,
                    full_name: user.full_name,
                    phone: user.phone,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (loginError) {
            console.error("Login error:", loginError.message);

            return res.status(500).json({
                success: false,
                message: "Unable to complete login"
            });
        }
    });
});

 // ============================================================
 // BUYER ENQUIRY API
 // ============================================================

// 1. BUYER SENDS AN ENQUIRY
app.post("/api/enquiries", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "buyer") {
            return res.status(403).json({
                success: false,
                message: "Only buyers can send enquiries"
            });
        }

        const propertyId = Number(req.body.property_id);

        if (!Number.isInteger(propertyId) || propertyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid property ID"
            });
        }

        const connection = db.promise();

        // Find buyer profile using login email
        let [buyers] = await connection.query(
            "SELECT buyer_id FROM buyers WHERE LOWER(email) = LOWER(?) LIMIT 1",
            [req.user.email]
        );

        // Create buyer profile if it does not exist
        if (buyers.length === 0) {
            const [users] = await connection.query(
                `SELECT full_name, email, phone
                 FROM users
                 WHERE user_id = ? AND role = 'buyer'`,
                [req.user.user_id]
            );

            if (users.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Buyer account not found"
                });
            }

            const [newBuyer] = await connection.query(
                `INSERT INTO buyers (name, email, phone)
                 VALUES (?, ?, ?)`,
                [
                    users[0].full_name,
                    users[0].email,
                    users[0].phone
                ]
            );

            buyers = [{ buyer_id: newBuyer.insertId }];
        }

        // Check property
        const [properties] = await connection.query(
            `SELECT property_id, broker_id, status
             FROM properties
             WHERE property_id = ?`,
            [propertyId]
        );

        if (properties.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Property not found"
            });
        }

        const property = properties[0];

        if (String(property.status).toLowerCase() !== "available") {
            return res.status(400).json({
                success: false,
                message: "This property is not available"
            });
        }

        if (!property.broker_id) {
            return res.status(400).json({
                success: false,
                message: "No broker has been assigned to this property yet"
            });
        }

        // Save enquiry
        const [result] = await connection.query(
            `INSERT INTO enquiries
             (buyer_id, property_id, broker_id, status)
             VALUES (?, ?, ?, 'Pending')`,
            [
                buyers[0].buyer_id,
                propertyId,
                property.broker_id
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully",
            enquiry_id: result.insertId
        });

    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "You have already enquired about this property"
            });
        }

        console.error("Buyer enquiry error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to submit enquiry"
        });
    }
});


// 2. BROKER VIEWS ASSIGNED BUYER ENQUIRIES
app.get("/api/broker/enquiries", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "broker") {
            return res.status(403).json({
                success: false,
                message: "Broker access required"
            });
        }

        const [rows] = await db.promise().query(
            `SELECT
                e.enquiry_id,
                e.status,
                e.created_at,
                b.name AS buyer_name,
                b.email AS buyer_email,
                b.phone AS buyer_phone,
                p.title AS property_title,
                p.property_id
             FROM enquiries e
             JOIN brokers br ON e.broker_id = br.broker_id
             JOIN buyers b ON e.buyer_id = b.buyer_id
             JOIN properties p ON e.property_id = p.property_id
             WHERE LOWER(br.email) = LOWER(?)
             ORDER BY e.created_at DESC`,
            [req.user.email]
        );

        return res.json({
            success: true,
            enquiries: rows
        });

    } catch (err) {
        console.error("Broker enquiry error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to load enquiries"
        });
    }
});


// 3. BROKER UPDATES ENQUIRY STATUS
app.put("/api/enquiries/:id/status", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "broker") {
            return res.status(403).json({
                success: false,
                message: "Broker access required"
            });
        }

        const enquiryId = Number(req.params.id);
        const status = req.body.status;

        const allowedStatuses = [
            "Pending",
            "Contacted",
            "Interested",
            "Closed"
        ];

        if (!Number.isInteger(enquiryId) || enquiryId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry status"
            });
        }

        const [result] = await db.promise().query(
            `UPDATE enquiries e
             JOIN brokers br ON e.broker_id = br.broker_id
             SET e.status = ?
             WHERE e.enquiry_id = ?
             AND LOWER(br.email) = LOWER(?)`,
            [status, enquiryId, req.user.email]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found or not assigned to you"
            });
        }

        return res.json({
            success: true,
            message: "Enquiry status updated successfully"
        });

    } catch (err) {
        console.error("Enquiry status update error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to update enquiry status"
        });
    }
});

// ============================================================
// BUYER VIEW: MY ENQUIRIES AND ASSIGNED BROKER DETAILS
// ============================================================

app.get("/api/buyer/enquiries", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "buyer") {
            return res.status(403).json({
                success: false,
                message: "Buyer access required"
            });
        }

        const [rows] = await db.promise().query(
            `SELECT
                e.enquiry_id,
                e.status,
                e.created_at,
                p.property_id,
                p.title AS property_title,
                p.property_type,
                p.location,
                p.price,
                br.name AS broker_name,
                br.email AS broker_email,
                br.phone AS broker_phone,
                br.company AS broker_company
             FROM enquiries e
             JOIN buyers b ON e.buyer_id = b.buyer_id
             JOIN properties p ON e.property_id = p.property_id
             JOIN brokers br ON e.broker_id = br.broker_id
             WHERE LOWER(b.email) = LOWER(?)
             ORDER BY e.created_at DESC`,
            [req.user.email]
        );

        return res.json({
            success: true,
            enquiries: rows
        });

    } catch (err) {
        console.error("Buyer enquiries error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to load your enquiries"
        });
    }
});
// ============================================================
// BUYER: GET LOGGED-IN BUYER ID
// ============================================================

app.get("/api/buyer/profile", authenticateToken, async (req, res) => {

    try {

        if (req.user.role !== "buyer") {
            return res.status(403).json({
                success: false,
                message: "Buyer access required"
            });
        }

        const [rows] = await db.promise().query(
            `SELECT buyer_id, name, email, phone
             FROM buyers
             WHERE LOWER(email) = LOWER(?)
             LIMIT 1`,
            [req.user.email]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Buyer profile not found"
            });
        }

        return res.json({
            success: true,
            buyer: rows[0]
        });

    } catch (err) {

        console.error("Buyer profile error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to load buyer profile"
        });

    }

});

// All API routes above
// Broker verification routes above
// Other module routes above

/* ============================================================
   BROKER DOCUMENT VERIFICATION - ADMIN APIs
   ============================================================ */

// GET: View all brokers who submitted documents
app.get("/api/broker-verifications", (req, res) => {
    db.query(
        `SELECT
            broker_id,
            name,
            email,
            phone,
            company,
            document_name,
            document_number,
            verification_status,
            rejection_reason,
            verified_at
         FROM brokers
         WHERE document_name IS NOT NULL
           AND document_number IS NOT NULL
         ORDER BY broker_id DESC`,
        (err, results) => {
            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to load broker documents"
                );
            }

            res.json({
                success: true,
                brokers: results
            });
        }
    );
});

// PUT: Approve or reject broker documents
app.put("/api/broker-verifications/:id", (req, res) => {
    const brokerId = Number(req.params.id);
    const { status, rejection_reason } = req.body;

    if (!Number.isInteger(brokerId) || brokerId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid broker ID"
        });
    }

    if (!["Verified", "Rejected", "Pending"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid verification status"
        });
    }

    db.query(
        `UPDATE brokers
         SET verification_status = ?,
             rejection_reason = ?,
             verified_at = CASE
                 WHEN ? = 'Verified' THEN CURRENT_TIMESTAMP
                 ELSE NULL
             END
         WHERE broker_id = ?
           AND document_name IS NOT NULL
           AND document_number IS NOT NULL`,
        [
            status,
            status === "Rejected" ? (rejection_reason || null) : null,
            status,
            brokerId
        ],
        (err, result) => {
            if (err) {
                return errorResponse(
                    res,
                    err,
                    "Unable to update broker verification"
                );
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Broker or submitted documents not found"
                });
            }

            res.json({
                success: true,
                message: `Broker documents marked as ${status}`
            });
        }
    );
});

 // ADMIN: VIEW ALL UPLOADED BROKER DOCUMENTS

app.get(
    "/api/admin/broker-documents",
    authenticateAdmin,
    async (req, res) => {
        try {
            const [documents] = await db.promise().query(`
                SELECT
                    bd.document_id,
                    bd.broker_id,
                    b.name AS broker_name,
                    b.email,
                    b.company,
                    bd.document_type,
                    bd.verification_status,
                    bd.rejection_reason,
                    bd.uploaded_at,
                    bd.verified_at
                FROM broker_documents bd
                INNER JOIN brokers b
                    ON bd.broker_id = b.broker_id
                ORDER BY bd.uploaded_at DESC
            `);

            return res.json({
                success: true,
                documents
            });

        } catch (err) {
            return errorResponse(
                res,
                err,
                "Unable to load broker documents"
            );
        }
    }
);

// ADMIN: VIEW A PRIVATE BROKER DOCUMENT

app.get(
    "/api/admin/broker-documents/:id/file",
    authenticateAdmin,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);

            if (!Number.isInteger(documentId) || documentId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid document ID"
                });
            }

            const [documents] = await db.promise().query(
                `SELECT document_path
                 FROM broker_documents
                 WHERE document_id = ?
                 LIMIT 1`,
                [documentId]
            );

            if (!documents.length) {
                return res.status(404).json({
                    success: false,
                    message: "Document not found"
                });
            }

            const safeFilename = path.basename(
                documents[0].document_path
            );

            const filePath = path.join(
                uploadFolder,
                safeFilename
            );

            return res.sendFile(filePath, {
                headers: {
                    "Content-Disposition": "inline"
                }
            }, (err) => {
                if (err && !res.headersSent) {
                    return res.status(404).json({
                        success: false,
                        message: "Uploaded file could not be found"
                    });
                }
            });

        } catch (err) {
            return errorResponse(
                res,
                err,
                "Unable to open broker document"
            );
        }
    }
);

// ADMIN: APPROVE OR REJECT INDIVIDUAL BROKER DOCUMENTS

app.put(
    "/api/admin/broker-documents/:id/status",
    authenticateAdmin,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);
            const { status, rejection_reason } = req.body;

            if (!Number.isInteger(documentId) || documentId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid document ID"
                });
            }

            if (!["Verified", "Rejected"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid verification status"
                });
            }

            if (
                status === "Rejected" &&
                (typeof rejection_reason !== "string" ||
                 !rejection_reason.trim())
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Rejection reason is required"
                });
            }

            const [result] = await db.promise().query(
                `UPDATE broker_documents
                 SET verification_status = ?,
                     rejection_reason = ?,
                     verified_at = CURRENT_TIMESTAMP
                 WHERE document_id = ?`,
                [
                    status,
                    status === "Rejected"
                        ? rejection_reason.trim()
                        : null,
                    documentId
                ]
            );

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Broker document not found"
                });
            }

            return res.json({
                success: true,
                message: `Document marked as ${status}`
            });

        } catch (err) {
            return errorResponse(
                res,
                err,
                "Unable to update document status"
            );
        }
    }
);
// ============================================================
// ADMIN: DELETE PROPERTY DOCUMENT
// ============================================================

app.delete(
    "/api/property-documents/:id",
    authenticateAdmin,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);

            if (!Number.isInteger(documentId) || documentId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid document ID"
                });
            }

            // Find the document and its property
            const [documents] = await db.promise().query(
                `SELECT property_id, document_path
                 FROM property_documents
                 WHERE document_id = ?
                 LIMIT 1`,
                [documentId]
            );

            if (!documents.length) {
                return res.status(404).json({
                    success: false,
                    message: "Property document not found"
                });
            }

            const propertyId = documents[0].property_id;

            // Delete the document record
            await db.promise().query(
                `DELETE FROM property_documents
                 WHERE document_id = ?`,
                [documentId]
            );

            // Get remaining property documents
            const [remainingDocs] = await db.promise().query(
                `SELECT document_name, verification_status
                 FROM property_documents
                 WHERE property_id = ?`,
                [propertyId]
            );

            // Get property plan and category details
            const [properties] = await db.promise().query(
                `SELECT
                    property_category,
                    listing_purpose,
                    floor_plan_path,
                    floor_plan_status,
                    site_plan_path,
                    site_plan_status
                 FROM properties
                 WHERE property_id = ?
                 LIMIT 1`,
                [propertyId]
            );

            if (!properties.length) {
                return res.json({
                    success: true,
                    message: "Document deleted successfully"
                });
            }

            const property = properties[0];

            // Ownership proof must be present and verified
            const hasOwnershipProof = remainingDocs.some(doc => {
                const name = (doc.document_name || "").toLowerCase();

                return (
                    name.includes("sale deed") ||
                    name.includes("title deed")
                );
            });

            const allDocumentsVerified =
                remainingDocs.length > 0 &&
                remainingDocs.every(
                    doc => doc.verification_status === "Verified"
                );

            // Determine whether a plan is required
            let planRequired = false;
            let planStatus = "Not Required";

            if (
                property.property_category === "Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                planStatus = property.floor_plan_status;
            } else if (
                property.property_category === "Non-Built" &&
                property.listing_purpose === "Sale"
            ) {
                planRequired = true;
                planStatus = property.site_plan_status;
            } else if (
                property.property_category === "Built" &&
                property.listing_purpose === "Rent" &&
                property.floor_plan_path
            ) {
                planRequired = true;
                planStatus = property.floor_plan_status;
            }

            // Calculate overall property verification status
            let verificationStatus = "Pending";

            const hasRejectedDocument = remainingDocs.some(
                doc => doc.verification_status === "Rejected"
            );

            if (
                hasRejectedDocument ||
                (planRequired && planStatus === "Rejected")
            ) {
                verificationStatus = "Rejected";
            } else if (
                hasOwnershipProof &&
                allDocumentsVerified &&
                (!planRequired || planStatus === "Verified")
            ) {
                verificationStatus = "Verified";
            }

            await db.promise().query(
                `UPDATE properties
                 SET property_verification_status = ?
                 WHERE property_id = ?`,
                [verificationStatus, propertyId]
            );

            return res.json({
                success: true,
                message: "Property document deleted successfully",
                property_verification_status: verificationStatus
            });

        } catch (err) {
            console.error("Delete property document error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to delete property document"
            });
        }
    }
);
// API 404 HANDLER — KEEP THIS LAST
app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("EstateInvest server running on port " + PORT);
});