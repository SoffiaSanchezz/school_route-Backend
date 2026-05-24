const express = require('express');
const authRoutes = require('../../modules/auth/presentation/authRoutes');

const router = express.Router();

router.use('/auth', authRoutes);

module.exports = router;
