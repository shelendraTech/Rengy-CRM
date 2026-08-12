export const notFound = (req, res) => {
  return res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};


export const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation error",
      errors: err.errors,
    });
  }

  // MongoDB Duplicate Key Error
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate value already exists",
    });
  }

  // Default Error
  return res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
};