// backend/db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file ka path set karna
const dbPath = path.resolve(__dirname, 'fragrance.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database connection error:', err.message);
  else console.log('Connected to the SQLite luxury database.');
});

db.serialize(() => {
  // 1. Users Table (Customer Records)
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  )`);

  // 2. Products Table (Fragrance Inventory)
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    concentration TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    top_notes TEXT,
    heart_notes TEXT,
    base_notes TEXT,
    image_url TEXT,
    stock INTEGER DEFAULT 10
  )`);

  // 3. Orders Table (Checkout History)
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    total_price REAL,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  // Seed 6 Luxury Items if table is empty
  db.get("SELECT COUNT(*) as count FROM products", [], (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT INTO products 
  (name, brand, concentration, price, description, top_notes, image_url) 
  VALUES (?, ?, ?, ?, ?, ?, ?)`);

      const luxuryProducts = [
  ["Oud Wood", "Tom Ford", "Eau de Parfum", 295.00, "A smoky description", "Oud, Sandalwood", 
  "https://www.boutiquederoyal.com/cdn/shop/files/3_62dac4fe-8fd3-4a59-950c-c49268a7417c_1080x.jpg?v=1752323811"],
  
  ["Baccarat Rouge 540", "Maison Francis Kurkdjian", "Extrait de Parfum", 435.00, "A poetic alchemy", "Jasmine, Saffron", 
  "https://nuochoamc.com/upload/images/san-pham/1340/baccarat-rouge-540-extrait-3.webp"],
  
  ["Aventus", "Creed", "Eau de Parfum", 475.00, "Inspired by dramatic", "Bergamot, Blackcurrant", 
  "https://www.boutiquederoyal.com/cdn/shop/files/4_39016292-a5ba-497b-83ac-a1a73d4ea2cb_1400x.jpg?v=1756897974"],
  
  ["Bleu de Chanel", "Chanel", "Parfum", 160.00, "Masculine freedom", "Citrus, Woods", 
  "https://cdn.media.amplience.net/i/frasersdev/75401069_o_a4?v=20260304120143?fmt=auto&upscale=true&w=450&h=450&sm=scaleFit&$h-ttl$"],
  
  ["Santal 33", "Le Labo", "Eau de Parfum", 310.00, "Sensual universality", "Cardamom, Iris", 
  "https://m.media-amazon.com/images/I/61YP9BDp7RL._AC_UF1000,1000_QL80_.jpg"],
  
  ["Gipsy Water", "Byredo", "Eau de Parfum", 200.00, "Romany lifestyle", "Bergamot, Lemon", 
  "https://www.scentedsamples.co.uk/cdn/shop/files/IMG-8003.jpg?v=1712243831&width=1946"],
];

      for (const prod of luxuryProducts) {
        stmt.run(prod);
      }
      stmt.finalize();
      console.log('Database seeded with 6 luxury fragrances successfully.');
    }
  });
});

module.exports = db;