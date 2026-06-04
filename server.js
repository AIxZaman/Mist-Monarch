// backend/server.js
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('./db'); // Jo file humne abhi banayi

const app = express();
const PORT = 5000;
const JWT_SECRET = 'luxury_secret_key_2026'; // Token security key

app.use(cors());
app.use(express.json());

// Middleware: Protected routes check karne ke liye (Jaise order lagana)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Access denied. Please log in.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Session expired. Log in again.' });
    req.user = user;
    next();
  });
};

// --- 1. USER AUTHENTICATION ROUTES ---

// Registration API
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields are required.' });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`;
    
    db.run(sql, [name, email, hashedPassword], function(err) {
      if (err) {
        return res.status(400).json({ error: 'Email already registered.' });
      }
      const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET, { expiresIn: '24h' });
      res.status(201).json({ token, user: { id: this.lastID, name, email } });
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Login API
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'All fields are required.' });

  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    if (!user) return res.status(400).json({ error: 'User does not exist.' });
    
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) return res.status(400).json({ error: 'Invalid password.' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// --- 2. PRODUCT CATALOG ROUTES ---

// Fetch All Products (with optional brand filtering)
app.get('/api/products', (req, res) => {
  const { brand } = req.query;
  let sql = `SELECT * FROM products`;
  let params = [];

  if (brand) {
    sql += ` WHERE brand = ?`;
    params.push(brand);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Fetch Single Product by ID (For detail page)
app.get('/api/products/:id', (req, res) => {
  db.get(`SELECT * FROM products WHERE id = ?`, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Product not found.' });
    res.json(row);
  });
});

// --- 3. ORDERS ROUTE (PROTECTED) ---

// Place Order
app.post('/api/orders', authenticateToken, (req, res) => {
  const { total_price } = req.body;
  if (!total_price) return res.status(400).json({ error: 'Order total is missing.' });

  const sql = `INSERT INTO orders (user_id, total_price) VALUES (?, ?)`;
  
  db.run(sql, [req.user.id, total_price], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Order placed successfully.', orderId: this.lastID });
  });
});

// Server activation
app.listen(PORT, () => {
  console.log(`Luxury Backend Server active on http://localhost:${PORT}`);
});