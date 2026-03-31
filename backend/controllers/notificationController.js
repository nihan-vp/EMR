const Notification = require('../models/Notification');

// Create notification
exports.createNotification = async (req, res, next) => {
  try {
    const { user, message, type, link } = req.body;
    const notification = await Notification.create({
      user, message, type, link, createdBy: req.user._id
    });
    res.status(201).json({ message: 'Notification created', notification });
  } catch (error) {
    next(error);
  }
};

// Get notifications (optionally by user)
exports.getNotifications = async (req, res, next) => {
  try {
    const { user } = req.query;
    const query = {};
    if (user) query.user = user;
    const notifications = await Notification.find(query).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    next(error);
  }
};

// Mark as read
exports.markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    notification.read = true;
    await notification.save();
    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    next(error);
  }
};

// Delete notification
exports.deleteNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    await notification.remove();
    res.json({ message: 'Notification deleted' });
  } catch (error) {
    next(error);
  }
};
