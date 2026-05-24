const jwt = require('jsonwebtoken');
const config = require('../../../app/config');
const userRepository = require('../../../infrastructure/repositories/MongooseUserRepository');
const AppError = require('../../../core/errors/AppError');

class LoginUser {
  async execute(email, password) {
    if (!email || !password) {
      throw new AppError('Please provide email and password', 400);
    }

    // Check if user exists and password is correct
    const user = await userRepository.findByEmail(email);
    
    if (!user || !(await user.correctPassword(password, user.password))) {
      throw new AppError('Incorrect email or password', 401);
    }

    // Generate token
    const token = this.signToken(user._id);

    return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
  }

  signToken(id) {
    return jwt.sign({ id }, config.jwtSecret, {
      expiresIn: '90d',
    });
  }
}

module.exports = new LoginUser();
