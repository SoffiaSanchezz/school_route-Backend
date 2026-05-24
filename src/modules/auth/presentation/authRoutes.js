const express = require('express');
const authController = require('./AuthController');
const validate = require('../../../app/middlewares/validate');
const { registerSchema, loginSchema } = require('../../../shared/validators/authValidators');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
