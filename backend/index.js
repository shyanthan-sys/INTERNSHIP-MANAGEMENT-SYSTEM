require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const internshipRoutes = require('./routes/internships');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/internships', internshipRoutes);
app.use('/analytics', require('./routes/analytics'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err.message);
  });