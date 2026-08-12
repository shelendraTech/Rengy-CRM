import { body } from "express-validator";

export const contactValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .isMobilePhone("any")
    .withMessage("Please provide a valid phone number"),

  body("company")
    .trim()
    .notEmpty()
    .withMessage("Company is required"),

  body("status")
    .optional()
    .isIn(["Lead", "Prospect", "Customer"])
    .withMessage(
      "Status must be Lead, Prospect or Customer"
    ),

  body("notes")
    .optional()
    .trim(),
];