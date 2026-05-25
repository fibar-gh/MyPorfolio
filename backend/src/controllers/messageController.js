const Message = require('../models/Message');

function isEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

exports.createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) return res.status(400).json({ message: 'All contact fields are required.' });
    if (!isEmail(email)) return res.status(400).json({ message: 'Please provide a valid email address.' });
    if (message.trim().length < 10) return res.status(400).json({ message: 'Message must be at least 10 characters.' });

    const savedMessage = await Message.create({ name, email, subject, message });
    res.status(201).json({ message: 'Message saved successfully.', contact: savedMessage });
  } catch (error) {
    next(error);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ messages });
  } catch (error) {
    next(error);
  }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found.' });
    res.json({ message: 'Message deleted.' });
  } catch (error) {
    next(error);
  }
};
