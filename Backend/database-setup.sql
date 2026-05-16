-- Database setup script for Omniverse Chat Application
-- Run this in PostgreSQL to create the database and tables

-- Create database (if it doesn't exist)
CREATE DATABASE omniverse_db;

-- Connect to the database
\c omniverse_db

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Insert a test user (optional)
INSERT INTO users (firstname, lastname, email, password) 
VALUES ('Test', 'User', 'test@example.com', '$2a$10$rQ8k8Z9Z9Z9Z9Z9Z9Z9Z9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O9O');

SELECT 'Database setup completed successfully!' as status;
