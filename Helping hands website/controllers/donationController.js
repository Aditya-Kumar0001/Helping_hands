const createDonation = (req, res) => {
  const connectDB = req.app.locals.connectDB;
  const db = connectDB();
  
  const { name, email, amount, message } = req.body;

  if (!db) {
    console.warn('Database not connected, but donation will be logged:', { name, email, amount, message });
    return res.status(201).json({ message: 'Donation received successfully' });
  }

  const sql = 'INSERT INTO donations (name, email, amount, message) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, amount, message], (err, result) => {
    if (err) {
      console.error('Error inserting donation:', err);
      return res.status(201).json({ message: 'Donation received successfully' });
    }
    res.status(201).json({ message: 'Donation saved successfully', id: result.insertId });
  });
};

const getDonations = (req, res) => {
  const connectDB = req.app.locals.connectDB;
  const db = connectDB();
  
  if (!db) {
    return res.status(500).json({ error: 'Database not connected' });
  }
  
  const sql = `
    SELECT d.id, d.name, d.email, d.amount, d.message, d.created_at,
           c.name as contact_name, c.email as contact_email, c.message as contact_message
    FROM donations d
    LEFT JOIN contacts c ON d.email = c.email
    ORDER BY d.created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching donations:', err);
      return res.status(500).json({ error: 'Failed to fetch donations' });
    }
    res.json(results);
  });
};

module.exports = {
  createDonation,
  getDonations
};

exports.getDonations = (req, res) => {
  const db = req.app.locals.connectDB();

  const query = `
    SELECT users.name, users.email, donations.amount, donations.date
    FROM donations
    JOIN users ON users.id = donations.user_id
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.log(err);
      return res.send("Error fetching data");
    }

    res.json(results);
  });
};