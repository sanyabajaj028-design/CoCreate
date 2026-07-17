require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const ideaRoutes = require('./routes/ideas');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);

// Database Connection
const { MongoMemoryServer } = require('mongodb-memory-server');
const fs = require('fs');
const path = require('path');

async function connectDB() {
  try {
    const dbPath = path.join(__dirname, 'local-db');
    if (!fs.existsSync(dbPath)) {
      fs.mkdirSync(dbPath);
    }
    
    // Explicitly start mongod process pointing to the local-db folder
    const mongoServer = await MongoMemoryServer.create({
      instance: {
        dbPath: dbPath,
        storageEngine: 'wiredTiger'
      }
    });
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log('MongoDB Memory Server Connected (Persistent) on ' + uri);
  } catch (err) {
    console.log('Database connection error:', err);
  }
}
connectDB();

// Socket.io Real-time Chat
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('joinRoom', ({ ideaId }) => {
    socket.join(ideaId);
    console.log(`Socket ${socket.id} joined room ${ideaId}`);
  });

  socket.on('chatMessage', (msg) => {
    io.to(msg.ideaId).emit('message', msg);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
