import { Request, Response } from "express";
import { pool } from "../config/database";
import bcrypt from "bcrypt";

export const registerUser = async (req: Request, res: Response) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            accountType
        } = req.body;

        // Check required fields
        if (!firstName || !lastName || !email || !password || !accountType) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        // Validate account type
        const allowedRoles = [
            "assistance_seeker",
            "donor",
            "supplier"
        ];

        if (!allowedRoles.includes(accountType)) {
            return res.status(400).json({
                message: "Invalid account type."
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        // Check if email already exists
        const existingUser = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [email.toLowerCase()]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Save user
        const result = await pool.query(
            `INSERT INTO users
            (first_name, last_name, email, password_hash, account_type)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, first_name, last_name, email, account_type, created_at`,
            [
                firstName.trim(),
                lastName.trim(),
                email.toLowerCase().trim(),
                passwordHash,
                accountType
            ]
        );

        return res.status(201).json({
            message: "Account created successfully!",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Something went wrong during registration."
        });
    }
};
import jwt from "jsonwebtoken";

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        // Find user by email
        const result = await pool.query(
            `SELECT id, first_name, last_name, email,
                    password_hash, account_type
             FROM users
             WHERE email = $1`,
            [email.toLowerCase().trim()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const user = result.rows[0];

        // Compare entered password with stored hash
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Check JWT secret
        const jwtSecret = process.env.JWT_SECRET;

        if (!jwtSecret) {
            throw new Error("JWT_SECRET is not configured.");
        }

        // Create authentication token
        const token = jwt.sign(
            {
                userId: user.id,
                accountType: user.account_type
            },
            jwtSecret,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                firstName: user.first_name,
                lastName: user.last_name,
                email: user.email,
                accountType: user.account_type
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login."
        });
    }
};