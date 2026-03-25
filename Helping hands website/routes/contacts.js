const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.post("/contact", (req, res) => {
  const db = req.app.locals.connectDB();

  const { name, email, message } = req.body;

  const query = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(query, [name, email, message], (err) => {
    if (err) {
      console.log(err);
      return res.send("Error saving contact");
    }

    res.send("Message sent successfully ✅");
  });
});

module.exports = router;