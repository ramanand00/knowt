// backend/server.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

// Allow all origins for development
app.use(cors({
  origin: true, // Allow all origins
  credentials: true
}));

// Or specify specific origins
// app.use(cors({
//   origin: ['http://localhost:5173', 'http://localhost:8081', 'http://192.168.x.x:5173'],
//   credentials: true
// }));

app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));

app.get("/", (req, res) => {
  res.send("Knowtica API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {  // Listen on all network interfaces
  console.log(`Server running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
  console.log(`Network: http://${getLocalIp()}:${PORT}`);
});

// Helper function to get local IP
function getLocalIp() {
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}