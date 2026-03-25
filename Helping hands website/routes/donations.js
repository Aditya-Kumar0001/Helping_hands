const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');

// POST /api/donate
router.post('/donate', (req, res) => {
    const db = req.app.locals.connectDB();

    const { name, email, amount} = req.body;

    const userQuery = "INSERT INTo users (name , email) VALUES (?, ?)";

     db.query(userQuery, [name, email], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Error saving user");
    }

    const userId = result.insertId;

    const donationQuery = "INSERT INTO donations (user_id, amount) VALUES (?, ?)";

    db.query(donationQuery, [userId, amount], (err) => {
      if (err) {
        console.log(err);
        return res.send("Error saving donation");
      }

      res.send("Donation stored successfully ✅");
    });
  });
});

module.exports = router;

router.get('/donations', (req, res) => {
  const db = req.app.locals.connectDB();

  const query = `
    SELECT users.name, users.email, donations.amount, donations.date
    FROM donations
    JOIN users ON users.id = donations.user_id
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.log(err);
      return res.send("Error fetching donations");
    }

    res.json(results);
  });
});

module.exports = router;
