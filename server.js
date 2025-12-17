const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

// Create upload_images directory if it doesn't exist
const uploadDir = path.join(__dirname, 'upload_images');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log('Created upload_images directory');
}

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter to accept only images
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'));
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: fileFilter
});

// Database configuration
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Update with your MySQL password
    database: 'clickfit_db'
};

// Create database connection pool
let pool;

async function initializeDatabase() {
    try {
        // First connect without database to create it if it doesn't exist
        const connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
        console.log('Database created or already exists');
        await connection.end();

        // Now create the pool with the database
        pool = mysql.createPool(dbConfig);

        // Create users table
        await createUsersTable();

        // Create stored procedure
        await createAddUserProcedure();

        console.log('Database initialized successfully');
    } catch (error) {
        console.error('Error initializing database:', error);
    }
}

async function createUsersTable() {
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS users (
            userId INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            type VARCHAR(50) NOT NULL,
            active TINYINT(1) DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `;

    try {
        await pool.query(createTableQuery);
        console.log('Users table created or already exists');
    } catch (error) {
        console.error('Error creating users table:', error);
    }
}

async function createAddUserProcedure() {
    // Drop procedure if exists
    const dropProcedureQuery = 'DROP PROCEDURE IF EXISTS addUser';

    // Create stored procedure
    const createProcedureQuery = `
        CREATE PROCEDURE addUser(
            IN p_email VARCHAR(255),
            IN p_password VARCHAR(255),
            IN p_type VARCHAR(50),
            IN p_active TINYINT(1)
        )
        BEGIN
            INSERT INTO users (email, password, type, active)
            VALUES (p_email, p_password, p_type, p_active);
        END
    `;

    try {
        await pool.query(dropProcedureQuery);
        await pool.query(createProcedureQuery);
        console.log('Stored procedure addUser created successfully');
    } catch (error) {
        console.error('Error creating stored procedure:', error);
    }
}

// Initialize database on server start
initializeDatabase();

// Routes

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Upload endpoint
app.post('/upload', upload.array('images', 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No files uploaded'
            });
        }

        const uploadedFiles = req.files.map(file => ({
            filename: file.filename,
            originalname: file.originalname,
            size: file.size,
            path: file.path
        }));

        res.json({
            success: true,
            message: `Successfully uploaded ${req.files.length} image(s)`,
            files: uploadedFiles
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Error uploading files: ' + error.message
        });
    }
});

// Get all uploaded images
app.get('/images', (req, res) => {
    try {
        const files = fs.readdirSync(uploadDir);
        const images = files.map(file => ({
            filename: file,
            url: `/upload_images/${file}`
        }));

        res.json({
            success: true,
            images: images
        });
    } catch (error) {
        console.error('Error reading images:', error);
        res.status(500).json({
            success: false,
            message: 'Error reading images'
        });
    }
});

// Serve uploaded images
app.use('/upload_images', express.static(uploadDir));

// API endpoint to add user using stored procedure
app.post('/api/users', async (req, res) => {
    const { email, password, type, active } = req.body;

    if (!email || !password || !type) {
        return res.status(400).json({
            success: false,
            message: 'Email, password, and type are required'
        });
    }

    try {
        // Call stored procedure
        const [result] = await pool.query(
            'CALL addUser(?, ?, ?, ?)',
            [email, password, type, active !== undefined ? active : 1]
        );

        res.json({
            success: true,
            message: 'User added successfully',
            data: result
        });
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding user: ' + error.message
        });
    }
});

// Get all users
app.get('/api/users', async (req, res) => {
    try {
        const [users] = await pool.query('SELECT userId, email, type, active, created_at FROM users');

        res.json({
            success: true,
            users: users
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching users: ' + error.message
        });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File is too large. Maximum size is 5MB'
            });
        }
    }

    res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`Click Fit Server is running`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log(`Upload directory: ${uploadDir}`);
    console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('SIGTERM signal received: closing HTTP server');
    if (pool) {
        await pool.end();
    }
    process.exit(0);
});
