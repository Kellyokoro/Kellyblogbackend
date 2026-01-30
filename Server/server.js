const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const blogRouter = require('../Router/blogrouter')

dotenv.config()

const app = express();
const PORT = process.env.PORT || 4000

// Middleware
app.use(express.json())

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err))

// Routes
app.use('/api/blog', blogRouter)

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

