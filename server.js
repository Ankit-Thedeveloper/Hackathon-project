const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const medicalRoutes = require('./routes/medical');
const emergencyRoutes = require('./routes/emergency');

app.use('/api/auth', authRoutes);
app.use('/api/medical', medicalRoutes);
app.use('/api/emergency', emergencyRoutes);

app.get('/', (req, res) => {
  res.send('ABHA-Rescue API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
