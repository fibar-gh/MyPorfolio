const express = require('express');
const protect = require('../middleware/authMiddleware');
const { createMessage, getMessages, deleteMessage } = require('../controllers/messageController');

const router = express.Router();

router.post('/', createMessage);
router.get('/', protect, getMessages);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
