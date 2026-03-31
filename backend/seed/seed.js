const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Medicine = require('../models/Medicine');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const LabRequest = require('../models/LabRequest');
const Billing = require('../models/Billing');

dotenv.config({ path: '../.env' });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/emr_system';

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    await User.deleteMany();
    await Patient.deleteMany();
    await Medicine.deleteMany();
    await Appointment.deleteMany();
    await Prescription.deleteMany();
    await LabRequest.deleteMany();
    await Billing.deleteMany();

    // Users
    const password = await bcrypt.hash('Password123', 10);
    const users = await User.insertMany([
      { fullName: 'Admin User', email: 'admin@emr.com', phone: '1111111111', password, role: 'Admin', department: 'Admin', status: 'active' },
      { fullName: 'Dr. John Doe', email: 'doctor@emr.com', phone: '2222222222', password, role: 'Doctor', department: 'Cardiology', status: 'active' },
      { fullName: 'Nurse Jane', email: 'nurse@emr.com', phone: '3333333333', password, role: 'Nurse', department: 'General', status: 'active' },
      { fullName: 'Receptionist Rick', email: 'reception@emr.com', phone: '4444444444', password, role: 'Receptionist', department: 'Front Desk', status: 'active' },
      { fullName: 'Lab Tech Lisa', email: 'lab@emr.com', phone: '5555555555', password, role: 'Lab Technician', department: 'Lab', status: 'active' },
      { fullName: 'Pharmacist Phil', email: 'pharma@emr.com', phone: '6666666666', password, role: 'Pharmacist', department: 'Pharmacy', status: 'active' }
    ]);

    // Patients
    const patients = await Patient.insertMany([
      { patientId: 'P-0001', fullName: 'Alice Smith', gender: 'Female', age: 30, dateOfBirth: '1996-01-01', bloodGroup: 'A+', phone: '7777777777', email: 'alice@emr.com', address: '123 Main St', createdBy: users[3]._id },
      { patientId: 'P-0002', fullName: 'Bob Brown', gender: 'Male', age: 45, dateOfBirth: '1981-05-12', bloodGroup: 'B+', phone: '8888888888', email: 'bob@emr.com', address: '456 Oak Ave', createdBy: users[3]._id }
    ]);

    // Medicines
    const medicines = await Medicine.insertMany([
      { medicineName: 'Paracetamol', genericName: 'Acetaminophen', category: 'Analgesic', stock: 100, unit: 'Tablet', manufacturer: 'Pharma Inc', expiryDate: '2027-12-31', price: 2, reorderLevel: 10 },
      { medicineName: 'Amoxicillin', genericName: 'Amoxicillin', category: 'Antibiotic', stock: 50, unit: 'Capsule', manufacturer: 'MediCorp', expiryDate: '2026-06-30', price: 5, reorderLevel: 10 }
    ]);

    // Appointments
    const appointments = await Appointment.insertMany([
      { patient: patients[0]._id, doctor: users[1]._id, department: 'Cardiology', date: new Date(), time: '10:00', reason: 'Checkup', status: 'scheduled', token: 1, createdBy: users[3]._id },
      { patient: patients[1]._id, doctor: users[1]._id, department: 'Cardiology', date: new Date(), time: '11:00', reason: 'Consultation', status: 'scheduled', token: 2, createdBy: users[3]._id }
    ]);

    // Prescriptions
    await Prescription.insertMany([
      { patient: patients[0]._id, doctor: users[1]._id, appointment: appointments[0]._id, medicines: [{ medicine: medicines[0]._id, dosage: '500mg', frequency: '2x/day', duration: '5 days', instructions: 'After food' }], notes: 'Take rest', prescribedBy: users[1]._id },
      { patient: patients[1]._id, doctor: users[1]._id, appointment: appointments[1]._id, medicines: [{ medicine: medicines[1]._id, dosage: '250mg', frequency: '3x/day', duration: '7 days', instructions: 'Before food' }], notes: 'Hydrate well', prescribedBy: users[1]._id }
    ]);

    // Lab Requests
    await LabRequest.insertMany([
      { patient: patients[0]._id, requestedBy: users[1]._id, testName: 'Blood Test', category: 'Hematology', priority: 'normal', notes: 'Routine', status: 'pending' },
      { patient: patients[1]._id, requestedBy: users[1]._id, testName: 'X-Ray', category: 'Radiology', priority: 'urgent', notes: 'Chest pain', status: 'pending' }
    ]);

    // Billing
    await Billing.insertMany([
      { patient: patients[0]._id, appointment: appointments[0]._id, items: [{ description: 'Consultation', amount: 100, type: 'consultation' }], discount: 0, tax: 0, total: 100, paymentStatus: 'unpaid', paymentMethod: 'cash', invoiceNumber: 'INV-0001', createdBy: users[3]._id },
      { patient: patients[1]._id, appointment: appointments[1]._id, items: [{ description: 'Consultation', amount: 120, type: 'consultation' }], discount: 0, tax: 0, total: 120, paymentStatus: 'unpaid', paymentMethod: 'cash', invoiceNumber: 'INV-0002', createdBy: users[3]._id }
    ]);

    console.log('Seed data inserted!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
