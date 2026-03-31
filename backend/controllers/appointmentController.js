const Appointment = require('../models/Appointment');

// Create appointment
exports.createAppointment = async (req, res, next) => {
  try {
    const { patient, doctor, department, date, time, reason } = req.body;
    // Token/queue logic can be improved
    const token = Math.floor(Math.random() * 1000) + 1;
    const appointment = await Appointment.create({
      patient, doctor, department, date, time, reason, token, createdBy: req.user._id
    });
    res.status(201).json({ message: 'Appointment created', appointment });
  } catch (error) {
    next(error);
  }
};

// Get all appointments (with filters)
exports.getAppointments = async (req, res, next) => {
  try {
    const { status, doctor, patient, date } = req.query;
    const query = {};
    if (status) query.status = status;
    if (doctor) query.doctor = doctor;
    if (patient) query.patient = patient;
    if (date) query.date = date;
    const appointments = await Appointment.find(query)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName')
      .sort({ date: -1, time: -1 });
    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

// Get appointment by ID
exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    next(error);
  }
};

// Update appointment
exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    Object.assign(appointment, req.body);
    await appointment.save();
    res.json({ message: 'Appointment updated', appointment });
  } catch (error) {
    next(error);
  }
};

// Delete appointment
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    await appointment.remove();
    res.json({ message: 'Appointment deleted' });
  } catch (error) {
    next(error);
  }
};
