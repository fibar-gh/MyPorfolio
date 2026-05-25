const User = require('../models/User');
const generateToken = require('../utils/generateToken');

function sanitizeUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    res.json({ token: generateToken(user._id), user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

exports.me = async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};
