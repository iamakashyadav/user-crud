import mysql from "mysql2/promise";
import configs from "./config.js";

console.log("database file");

// Single connection pool instance (singleton pattern)
let connectionPool = null;

// Creates and returns a connection pool (singleton)
const createConnectionPool = () => {
    if (!connectionPool) {
        console.log("Creating new MySQL connection pool");
        connectionPool = mysql.createPool({
            ...configs.mysql,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            acquireTimeout: 60000,
            timeout: 60000,
            reconnect: true
        });
    }
    return connectionPool;
};


// Creates a single database connection
export const createSingleConnection = async () => {
    console.log("Creating single MySQL connection");
    try {
        return await mysql.createConnection({
            ...configs.mysql
        });
    } catch (error) {
        console.error("Failed to create single connection:", error);
        throw new Error(`Database connection failed: ${error.message}`);
    }
};


// Tests database connectivity
export const testDatabaseConnection = async () => {
    let connection = null;
    try {
        connection = await createSingleConnection();
        await connection.query("SELECT 1 as test");
        console.log("Database connection test successful");
        return { success: true };
    } catch (error) {
        console.error("Database connection test failed:", error);
        return { success: false, error };
    } finally {
        if (connection) {
            await connection.end();
        }
    }
};


// Executes a database query using connection pool
export const executeQuery = async (sql, params = []) => {
    const pool = createConnectionPool();
    
    try {
        console.log("Executing query:", sql.substring(0, 100) + "...");
        const [results] = await pool.execute(sql, params);
        return results;
    } catch (error) {
        console.error("Query execution failed:", error);
        console.error("SQL:", sql);
        console.error("Params:", params);
        throw new Error(`Query execution failed: ${error.message}`);
    }
};
