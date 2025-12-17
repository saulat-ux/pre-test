-- Test file for addUser Stored Procedure
-- This file demonstrates how to call the addUser stored procedure

USE clickfit_db;

-- Example 1: Add an admin user
CALL addUser('admin@clickfit.com', 'admin123', 'admin', 1);

-- Example 2: Add a regular member
CALL addUser('john.doe@clickfit.com', 'password123', 'member', 1);

-- Example 3: Add a trainer
CALL addUser('trainer.mike@clickfit.com', 'trainer123', 'trainer', 1);

-- Example 4: Add another member
CALL addUser('jane.smith@clickfit.com', 'password456', 'member', 1);

-- Example 5: Add an inactive user
CALL addUser('inactive.user@clickfit.com', 'password789', 'member', 0);

-- Example 6: Add a premium member
CALL addUser('premium@clickfit.com', 'premium123', 'premium', 1);

-- Verify the insertions
SELECT * FROM users;

-- Check only active users
SELECT userId, email, type, active, created_at
FROM users
WHERE active = 1;

-- Count users by type
SELECT type, COUNT(*) as count
FROM users
GROUP BY type;

-- Check if specific user exists
SELECT * FROM users WHERE email = 'john.doe@clickfit.com';

-- Sample update query (not using stored procedure)
-- UPDATE users SET active = 0 WHERE email = 'john.doe@clickfit.com';

-- Sample delete query (use with caution)
-- DELETE FROM users WHERE email = 'test@example.com';

/*
Expected Results:
- All CALL statements should execute successfully
- Users table should contain all inserted users
- Each user should have a unique userId (auto-incremented)
- Active status should be set correctly (1 or 0)
- Timestamps (created_at, updated_at) should be automatically set
*/
