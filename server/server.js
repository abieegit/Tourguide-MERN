// Import required packages
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

// Import your models
const UserModel = require('./models/Users')      // For contact messages
const DealModel = require('./models/Deal')       // For deals
const UserAuth = require('./models/UserAuth')    // For login/register
const Gallery = require('./models/Gallery')      // For gallery images



// Create an express app
const app = express()

// Middlewares
app.use(cors())           // To allow frontend to connect
app.use(express.json())   // To read JSON data from frontend

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/trip')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ Mongo connection error:', err))

// -------------------- USER AUTH --------------------

// Register new user
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check if user already exists
    const existingUser = await UserAuth.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Save user (no password hashing for simplicity)
    const user = new UserAuth({ name, email, password })
    await user.save()

    res.status(201).json({
      message: 'User created successfully',
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (err) {
    console.error('Error creating user:', err)
    res.status(500).json({ message: 'Error creating user' })
  }
})

// User login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await UserAuth.findOne({ email })
    if (!user || user.password !== password) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    res.json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email }
    })
    // res.window.location.reload();npm 
    
  } catch (err) {
    console.error('Error during login:', err)
    res.status(500).json({ message: 'Error during login' })
  }
})

// -------------------- CONTACT --------------------

// Save contact message
app.post('/api/contact', async (req, res) => {
  try {
    const created = await UserModel.create(req.body)
    res.status(201).json(created)
  } catch (err) {
    console.error('Error creating contact:', err)
    res.status(500).json({ message: 'Failed to submit contact message' })
  }
})

// Get all contact messages
app.get('/api/contact', async (req, res) => {
  try {
    const items = await UserModel.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (err) {
    console.error('Error fetching contacts:', err)
    res.status(500).json({ message: 'Failed to fetch contact messages' })
  }
})

// -------------------- DEALS --------------------

// Get all deals
app.get('/api/deals', async (req, res) => {
  try {
    const items = await DealModel.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (err) {
    console.error('Error fetching deals:', err)
    res.status(500).json({ message: 'Failed to fetch deals' })
  }
})

// Create new deal
app.post('/api/deals', async (req, res) => {
  try {
    const { title, description, price, imageUrl } = req.body

    if (!title || !description || !price || !imageUrl) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const created = await DealModel.create({ title, description, price, imageUrl })
    res.status(201).json(created)
  } catch (err) {
    console.error('Error creating deal:', err)
    res.status(500).json({ message: 'Failed to create deal' })
  }
})

// Update a deal
app.put('/api/deals/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { title, description, price, imageUrl } = req.body

    const updated = await DealModel.findByIdAndUpdate(
      id,
      { title, description, price, imageUrl },
      { new: true }
    )

    if (!updated) return res.status(404).json({ message: 'Deal not found' })

    res.json(updated)
  } catch (err) {
    console.error('Error updating deal:', err)
    res.status(500).json({ message: 'Failed to update deal' })
  }
})

// Delete a deal
app.delete('/api/deals/:id', async (req, res) => {
  try {
    const { id } = req.params
    const deleted = await DealModel.findByIdAndDelete(id)

    if (!deleted) return res.status(404).json({ message: 'Deal not found' })

    res.json({ message: 'Deal deleted successfully' })
  } catch (err) {
    console.error('Error deleting deal:', err)
    res.status(500).json({ message: 'Failed to delete deal' })
  }
})

// -------------------- GALLERY --------------------

// Add new image
app.post('/api/gallery', async (req, res) => {
  try {
    const { name, imageUrl } = req.body

    if (!name || !imageUrl) {
      return res.status(400).json({ message: 'Name and image URL are required' })
    }

    const newImage = new Gallery({ name, imageUrl })
    await newImage.save()

    res.status(201).json(newImage)
  } catch (err) {
    console.error('Error saving gallery image:', err)
    res.status(500).json({ message: 'Failed to save image' })
  }
})

// Get all gallery images
app.get('/api/gallery', async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 })
    res.json(images)
  } catch (err) {
    console.error('Error fetching gallery:', err)
    res.status(500).json({ message: 'Failed to fetch gallery' })
  }
})

// -------------------- SERVER --------------------
app.listen(5000, () => {
  console.log(' Server is running on http://localhost:5000')
})
