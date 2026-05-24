const AppError = require('../../core/errors/AppError');

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    const message = error.errors.map((i) => `${i.path.join('.')} : ${i.message}`).join(', ');
    next(new AppError(message, 400));
  }
};

module.exports = validate;
