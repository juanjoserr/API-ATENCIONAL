function validateResource(requiredFields) {
  return (req, res, next) => {
    const missingFields = requiredFields.filter((field) => !req.body[field]);

    if (missingFields.length > 0) {
      const error = new Error(`Faltan los campos: ${missingFields.join(', ')}`);
      error.status = 400;
      return next(error);
    }

    next();
  };
}

module.exports = {
  validateResource,
};
