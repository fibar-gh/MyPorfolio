function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors).map(item => item.message).join(', ');
    return res.status(400).json({ message });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'Duplicate value already exists.' });
  }

  return res.status(error.statusCode || 500).json({
    message: error.message || 'Server error. Please try again later.'
  });
}

module.exports = errorHandler;
