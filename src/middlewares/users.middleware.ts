import { NextFunction, Request, Response } from "express";
import joi from "joi";

export function validateSignUp(req: Request, res: Response, next: NextFunction) {
  const signUpSchema = joi.object({
    firstName: joi.string().trim().min(2).required().messages({
      "string.empty": "First name is required",
      "string.min": "First name must be at least 2 characters long",
    }),
    lastName: joi.string().trim().min(2).required().messages({
      "string.empty": "Last name is required",
      "string.min": "Last name must be at least 2 characters long",
    }),

    password: joi.string().trim().min(6).required().messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters long",
    }),
    email: joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Email must be a valid email address",
    }),
  });

  // if body is empty, return an error
  if (!req.body) return res.status(400).json({ message: "Request body cannot be empty" });

  const { value, error } = signUpSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: "Validation error", details: error.details });
  }
  req.body = value; // Use the validated and sanitized data
  next();
}
