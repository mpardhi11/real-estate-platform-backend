import { NextFunction, Request, Response } from "express";
import joi from "joi";

// middleware to validate create property request body
export function validateCreateProperty(req: Request, res: Response, next: NextFunction) {
  const createPropertySchema = joi.object({
    title: joi.string().trim().min(5).required().messages({
      "string.empty": "Title is required",
      "string.min": "Title must be at least 5 characters long",
    }),
    type: joi.string().valid("apartment", "house", "condo").required().messages({
      "string.empty": "Property type is required",
      "any.only": "Property type must be one of 'apartment', 'house', or 'condo'",
    }),
    isNew: joi.boolean().optional().default(false).messages({
      "boolean.base": "isNew must be a boolean value",
    }),
    description: joi.string().trim().allow("").messages({
      "string.base": "Description must be a string",
    }),
    price: joi.number().positive().required().messages({
      "number.base": "Price must be a number",
      "number.positive": "Price must be a positive number",
      "any.required": "Price is required",
    }),
    city: joi.string().trim().required().messages({
      "string.empty": "City is required",
    }),
    locality: joi.string().trim().required().messages({
      "string.empty": "Locality is required",
    }),
    state: joi.string().trim().required().messages({
      "string.empty": "State is required",
    }),
    budgetMin: joi.number().positive().required().messages({
      "number.base": "Budget minimum must be a number",
      "number.positive": "Budget minimum must be a positive number",
      "any.required": "Budget minimum is required",
    }),
    budgetMax: joi.number().positive().required().messages({
      "number.base": "Budget maximum must be a number",
      "number.positive": "Budget maximum must be a positive number",
      "any.required": "Budget maximum is required",
    }),
    isPremium: joi.boolean().optional().default(false).messages({
      "boolean.base": "isPremium must be a boolean value",
    }),
  });

  if (!req.body) return res.status(400).json({ message: "Request body cannot be empty" });

  const { value, error } = createPropertySchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: "Validation error", details: error.details });
  }
  req.body = value; // Use the validated and sanitized data
  next();
}
