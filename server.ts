import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User, Donor, BloodRequest } from './models.ts';

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_blood_connect_key';
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- DATABASE CONNECTION ---
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('MongoDB connection error:', err);
    }
  } else {
    console.warn('MONGODB_URI not found. Running with in-memory fallback (not persistent).');
  }

  // --- API ROUTES ---

  // Auth: Signup
  app.post('/api/auth/signup', async (req, res) => {
    try {
      const { name, email, password, bloodGroup } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const newUser = new User({ name, email, password: hashedPassword, bloodGroup });
      await newUser.save();
      
      const token = jwt.sign({ userId: newUser._id }, JWT_SECRET);
      res.json({ token, user: { id: newUser._id, name, email, bloodGroup } });
    } catch (error) {
      res.status(400).json({ message: 'Error creating user', error });
    }
  });

  // Auth: Login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user._id }, JWT_SECRET);
      res.json({ token, user: { id: user._id, name: user.name, email, bloodGroup: user.bloodGroup } });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Donors: Get All
  app.get('/api/donors', async (req, res) => {
    try {
      const donors = await Donor.find({ available: true });
      res.json(donors);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching donors' });
    }
  });

  // Requests: Create
  app.post('/api/requests', async (req, res) => {
    try {
      const newRequest = new BloodRequest(req.body);
      await newRequest.save();
      res.status(201).json(newRequest);
    } catch (error) {
      res.status(400).json({ message: 'Error creating request' });
    }
  });

  // Requests: Get All
  app.get('/api/requests', async (req, res) => {
    try {
      const requests = await BloodRequest.find().sort({ createdAt: -1 });
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching requests' });
    }
  });

  // --- VITE MIDDLEWARE ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
