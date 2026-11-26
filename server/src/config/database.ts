import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

export const pool = new Pool({
 host: process.env.DB_HOST,
port: Number(process.env.DB_PORT),
user: process.env.DB_USER,
 password: process.env.DB_PASSWORD,
 database: process.env.DB_NAME,
});

export const testConnection = async () => {
try {
const result = await pool.query("SELECT NOW()");
 console.log("Database connected successfully!");
 console.log(result.rows[0]);
 } catch (error) {
 console.error("Database connection failed:", error);
 }
};
