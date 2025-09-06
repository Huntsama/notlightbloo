require('dotenv').config();
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql');
const multer = require('multer');
const cors = require('cors');
// Setup for uploading files
const upload = multer({ dest: 'uploads/' });

const app = express();
const PORT = process.env.PORT || 8000;

// CORS configuration
const corsOptions = {
    origin: ['http://127.0.0.1:5500', 'http://localhost:7778'], // Add 'http://localhost:7778' to the list
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};


app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // Enable preflight for all routes

// Middleware for static files with added CORS
app.use('/uploads', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
    next();
}, express.static('uploads'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL');
});

// Token endpoint (OAuth2-style) for frontend
app.post('/token', async (req, res) => {
    const { username, password } = req.body;
    
    // Remove hardcoded credentials before deploying to production
    
    const sql = 'SELECT * FROM users WHERE username = ?';
    db.query(sql, [username], async (err, result) => {
        if (err) {
            res.status(500).send('Error querying the database');
            return;
        }

        if (result.length > 0) {
            const user = result[0];
            
            // Check if password field exists and is not null
            if (!user.password) {
                res.status(500).send('User password not configured');
                return;
            }
            
            const isValid = await bcrypt.compare(password, user.password);

            if (isValid) {
                const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
                res.json({ access_token: token, token_type: 'Bearer' });
            } else {
                res.status(401).send('Unauthorized: Incorrect password');
            }
        } else {
            res.status(404).send('User not found');
        }
    });
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ?';

    db.query(sql, [username], async (err, result) => {
        if (err) {
            res.status(500).send('Error querying the database');
            return;
        }

        if (result.length > 0) {
            const user = result[0];
            const isValid = await bcrypt.compare(password, user.password);

            if (isValid) {
                const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
                res.json({ access_token: token, token_type: 'Bearer' });
            } else {
                res.status(401).send('Unauthorized: Incorrect password');
            }
        } else {
            res.status(404).send('User not found');
        }
    });
});

app.post('/api/images', upload.any(), (req, res) => {
    const userId = req.body.userId; 

    if (!req.files.length) {
        return res.status(400).send('No files were uploaded.');
    }

    req.files.forEach(file => {
        const imageUrl = `/uploads/${file.filename}`;
        console.log(`Uploading image for user ID: ${userId} with URL: ${imageUrl}`);
        // Here you'd insert imageUrl and userId into your database
        const sql = 'INSERT INTO images (user_id, image_url) VALUES (?, ?)';
        db.query(sql, [userId, imageUrl], (err, result) => {
            if (err) {
                console.error('Error adding image:', err);
                return res.status(500).send('Error uploading image');
            }
        });
    });

    res.send(`${req.files.length} files uploaded successfully.`);
});

// Fetch User Images endpoint
app.get('/api/images/:userId', (req, res) => {
    const userId = req.params.userId;

    const sql = 'SELECT * FROM images WHERE user_id = ?';
    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error('Error fetching images:', err);
            res.status(500).send('Error fetching images');
            return;
        }
        res.json(results);
    });
});

// Use multer's middleware to handle file uploads in the PUT request
app.put('/api/images/:id', upload.single('image'), (req, res) => {
    const imageId = req.params.id;
    const file = req.file;

    if (!file) {
        return res.status(400).send('No image file uploaded.');
    }

    const imageUrl = `/uploads/${file.filename}`;

    // Update database record for the image with the new file path
    const sql = 'UPDATE images SET image_url = ? WHERE id = ?';
    db.query(sql, [imageUrl, imageId], (err, result) => {
        if (err) {
            console.error('Error updating image in database:', err);
            return res.status(500).send('Error updating image');
        }
        res.send('Image updated successfully');
    });
});


// Delete Image endpoint
app.delete('/api/images/:id', (req, res) => {
    const imageId = req.params.id;

    const sql = 'DELETE FROM images WHERE id = ?';
    db.query(sql, [imageId], (err, result) => {
        if (err) {
            console.error('Error deleting image:', err);
            res.status(500).send('Error deleting image');
            return;
        }
        res.send('Image deleted successfully');
    });
});

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
