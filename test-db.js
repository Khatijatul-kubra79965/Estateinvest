const mysql = require("mysql2");

console.log("Testing MySQL connection with user='root', password='8095', database='estateinvest'...");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "8095",
    database: "estateinvest"
});

connection.connect((err) => {
    if (err) {
        console.error("❌ MySQL Connection Failed!");
        console.error("Error Code:", err.code);
        console.error("Message:", err.message);
        console.log("\nPossible Fixes:");
        if (err.code === "ECONNREFUSED") {
            console.log("👉 MySQL service is NOT running. Please start MySQL in XAMPP or Windows Services.");
        } else if (err.code === "ER_ACCESS_DENIED_ERROR") {
            console.log("👉 Incorrect password! Check if your MySQL root password is blank (empty) or different from '8095'.");
        } else if (err.code === "ER_BAD_DB_ERROR") {
            console.log("👉 Database 'estateinvest' does not exist yet. Please create it in MySQL.");
        }
        process.exit(1);
    }

    console.log("✔ SUCCESS: Connected to MySQL successfully!");

    connection.query("SHOW TABLES", (err, tables) => {
        if (err) {
            console.error("Error fetching tables:", err.message);
        } else {
            console.log("\nExisting Tables in 'estateinvest':");
            if (tables.length === 0) {
                console.log("⚠️ No tables found! The database is empty.");
            } else {
                tables.forEach(t => console.log(" - " + Object.values(t)[0]));
            }
        }
        connection.end();
    });
});
