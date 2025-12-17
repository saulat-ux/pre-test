-- Click Fit Database Setup Script
-- This script creates the database, users table, and stored procedure

-- Create database
CREATE DATABASE IF NOT EXISTS clickfit_db;

-- Use the database
USE clickfit_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_active (active),
    INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Drop stored procedure if exists
DROP PROCEDURE IF EXISTS addUser;

-- Create stored procedure to add new user
DELIMITER //

CREATE PROCEDURE addUser(
    IN p_email VARCHAR(255),
    IN p_password VARCHAR(255),
    IN p_type VARCHAR(50),
    IN p_active TINYINT(1)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    -- Insert new user
    INSERT INTO users (email, password, type, active)
    VALUES (p_email, p_password, p_type, p_active);

    COMMIT;
END //

DELIMITER ;

-- Example: Call stored procedure to insert a new user
-- CALL addUser('john.doe@example.com', 'hashed_password_here', 'member', 1);
-- CALL addUser('admin@clickfit.com', 'hashed_admin_password', 'admin', 1);
-- CALL addUser('trainer@clickfit.com', 'hashed_trainer_password', 'trainer', 1);

-- Verify the stored procedure was created
SHOW PROCEDURE STATUS WHERE Db = 'clickfit_db' AND Name = 'addUser';

-- View table structure
DESCRIBE users;

-- Sample insert using stored procedure
DELIMITER //

BEGIN
    -- Insert sample admin user
    CALL addUser('admin@clickfit.com', 'admin123', 'admin', 1);

    -- Insert sample member user
    CALL addUser('member@clickfit.com', 'member123', 'member', 1);

    -- Insert sample trainer user
    CALL addUser('trainer@clickfit.com', 'trainer123', 'trainer', 1);

    -- Insert inactive user
    CALL addUser('inactive@clickfit.com', 'inactive123', 'member', 0);
END //

DELIMITER ;

-- Query to view all users
SELECT * FROM users;

-- Query to view only active users
SELECT userId, email, type, active, created_at
FROM users
WHERE active = 1;

-- Query to count users by type
SELECT type, COUNT(*) as user_count
FROM users
GROUP BY type;

-- Additional useful queries

-- Find user by email
-- SELECT * FROM users WHERE email = 'john.doe@example.com';

-- Update user active status
-- UPDATE users SET active = 0 WHERE userId = 1;

-- Delete user (not recommended, better to set active = 0)
-- DELETE FROM users WHERE userId = 1;

-- Get user count
-- SELECT COUNT(*) as total_users FROM users;

-- Get active user count
-- SELECT COUNT(*) as active_users FROM users WHERE active = 1;
