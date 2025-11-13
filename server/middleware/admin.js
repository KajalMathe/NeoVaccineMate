const User = require('../models/User');

module.exports = async function(req, res, next) {
  try {
    // This middleware runs *after* the standard auth middleware, so req.user is available.
    const user = await User.findById(req.user.id);

    if (!user || user.role !== 'admin') {
      return res.status(403).json({ msg: 'Access denied. Admin role required.' });
    }
    next();
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};