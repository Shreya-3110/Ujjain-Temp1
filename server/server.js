require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const ContactMessage = require('./models/ContactMessage');
const Project = require('./models/Project');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
// Assuming a local MongoDB installation on the default port
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ujjain_smart_city';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- API ROUTES ---

// Submit Contact Form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    
    const newMessage = new ContactMessage({ name, email, phone, message });
    await newMessage.save();
    
    res.status(201).json({ message: 'Contact message submitted successfully', data: newMessage });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Fetch all Projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add a test project (development only)
app.post('/api/seed-projects', async (req, res) => {
    try {
        const count = await Project.countDocuments();
        if (count === 0) {
            const seedProjects = [
                {
                    title: "Mahakal Lok Phase II",
                    status: "Ongoing",
                    description: "Extension of the Mahakal Lok corridor to include new passenger amenities and aesthetic lighting.",
                    category: "Heritage",
                    imageUrl: "images/ujjain_corridor_night.jpg"
                },
                {
                    title: "Smart Traffic Management System",
                    status: "Tender Stage",
                    description: "Installation of AI-powered traffic lights and ANPR cameras across 25 major intersections.",
                    category: "Mobility",
                    imageUrl: "images/command_center.jpg"
                },
                {
                    title: "Shipra Riverfront Development",
                    status: "Ongoing",
                    description: "Beautification of the Shipra riverfront to promote tourism and ensure cleanliness.",
                    category: "Heritage",
                    imageUrl: "images/ujjain_bg_light_topbottom.jpg"
                }
            ];
            await Project.insertMany(seedProjects);
            return res.json({ message: "Seed projects inserted successfully." });
        }
        res.json({ message: "Projects already exist, skipping seed." });
    } catch(err) {
        console.error('Error seeding projects:', err);
        res.status(500).json({ error: 'Failed to seed projects' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
