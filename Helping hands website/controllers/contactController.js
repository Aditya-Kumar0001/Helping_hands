const createContact = (req, res) => {
  const db = req.app.locals.connectDB(); 

  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("❌ Error inserting contact:", err);
      return res.status(500).send("Error saving contact");
    }

    res.send("Message saved successfully");
  });
};

module.exports = {
  createContact
};