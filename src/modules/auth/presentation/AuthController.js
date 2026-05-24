const registerUser = require('../application/RegisterUser');
const loginUser = require('../application/LoginUser');
const { successResponse } = require('../../../shared/responses/responseHandler');
const catchAsync = require('../../../core/utils/catchAsync');

class AuthController {
  register = catchAsync(async (req, res, next) => {
    const user = await registerUser.execute(req.body);
    successResponse(res, user, 'User registered successfully', 201);
  });

  login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    const result = await loginUser.execute(email, password);
    successResponse(res, result, 'Login successful');
  });
}

module.exports = new AuthController();
