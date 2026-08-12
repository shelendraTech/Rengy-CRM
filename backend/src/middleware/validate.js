import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  // Agar validation errors hain
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",

      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  // Validation successful
  next();
};