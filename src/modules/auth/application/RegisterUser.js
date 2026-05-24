const userRepository = require('../../../infrastructure/repositories/MongooseUserRepository');
const AppError = require('../../../core/errors/AppError');

class RegisterUser {
  async execute(userData) {
    const { email } = userData;
    
    // Check if user already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new AppError('User already exists with this email', 400);
    }

    // Create user
    const user = await userRepository.create(userData);
    
    // Remove password from response
    user.password = undefined;
    
    return user;
  }
}

module.exports = new RegisterUser();
