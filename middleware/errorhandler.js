// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error(err);

  // customize Mongoose duplicate key error
  if (err.code && err.code === 11000) {
    return res.status(409).json({ message: 'Duplicate field value entered' });
  }

  // default
  res.status(err.status || 500).json({
    message: err.message || 'Server Error'
  });
};
