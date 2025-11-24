const jwt = require('jsonwebtoken');

function generatetoken(payload){
    return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  });
}

module.exports = generatetoken