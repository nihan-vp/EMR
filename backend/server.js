const documentUploadRoutes = require('./routes/documentUploadRoutes');
app.use('/api/documents', documentUploadRoutes);
const auditLogRoutes = require('./routes/auditLogRoutes');
app.use('/api/auditlogs', auditLogRoutes);
const notificationRoutes = require('./routes/notificationRoutes');
app.use('/api/notifications', notificationRoutes);
const billingRoutes = require('./routes/billingRoutes');
app.use('/api/billings', billingRoutes);
const labRequestRoutes = require('./routes/labRequestRoutes');
app.use('/api/labrequests', labRequestRoutes);
const medicineRoutes = require('./routes/medicineRoutes');
app.use('/api/medicines', medicineRoutes);
const prescriptionRoutes = require('./routes/prescriptionRoutes');
app.use('/api/prescriptions', prescriptionRoutes);
const vitalRoutes = require('./routes/vitalRoutes');
app.use('/api/vitals', vitalRoutes);
const encounterRoutes = require('./routes/encounterRoutes');
app.use('/api/encounters', encounterRoutes);
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/uploads', express.static('uploads'));

// Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const appointmentRoutes = require('./routes/appointmentRoutes');
const patientRoutes = require('./routes/patientRoutes');

app.get('/', (req, res) => {
  res.send('EMR API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
