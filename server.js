const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// MongoDB connection (we will update this soon)
mongoose.connect("mongodb://nabeel:Burhans%40866@ac-nmdfujz-shard-00-00.dog8l6z.mongodb.net:27017,ac-nmdfujz-shard-00-01.dog8l6z.mongodb.net:27017,ac-nmdfujz-shard-00-02.dog8l6z.mongodb.net:27017/portfolioDB?ssl=true&replicaSet=atlas-ibar7w-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Mongo Error:", err));
// Schema
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Contact = mongoose.model('Contact', contactSchema);

// Route
app.post('/submit', async (req, res) => {
  const newContact = new Contact({
    name: req.body.name,
    email: req.body.email,
    message: req.body.message
  });

  await newContact.save();
  res.send("Message saved successfully!");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});