const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const donationRoutes = require('./routes/donations');
const contactRoutes = require('./routes/contacts');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); 
// Database connection (lazy-loaded)
app.locals.db = null;

// Connect to database when needed
const connectDB = () => {
  if (app.locals.db) return app.locals.db;
  
  const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Allexor',
    database: 'helpinghands_db'
  });
  
  db.connect((err) => {
    if (err) {
      console.error('❌ Error connecting to MySQL:', err);
      app.locals.db = null;
      return;
    }
    console.log('✅ Connected to MySQL database');
    app.locals.db = db;
  });
  
  return db; // ✅ IMPORTANT
};

// Make connectDB available to controllers
app.locals.connectDB = connectDB;

// Routes
app.use('/api', donationRoutes);
app.use('/api', contactRoutes);
app.get("/hello", (req, res) => {
  res.send("HELLO WORKING");
});
app.get("/test-db", (req, res) => {
  const db = connectDB();

  db.query("SELECT 1", (err, result) => {
    if (err) {
        console.log(err);
      return res.send(" DB Error");
    }
    res.send("DB Connected Successfully");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});