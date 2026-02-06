import { NextFunction, Request, Response } from "express";
import { AuthenticatedRequest } from "../middlewares/index.js";
import { CreatePropertyDTO } from "../types/properties.types.js";
export function createPropertyDTO(req: Request, res: Response, next: NextFunction) {
  try {
    const data = req.body;
    const user = (req as AuthenticatedRequest).user;
    const propertyDTO: CreatePropertyDTO = {
      title: data.title,
      type: data.type,
      price: data.price,
      description: data.description,
      configuration: data.configuration,
      faq: data.faq,
      city: data.city,
      locality: data.locality,
      state: data.state,
      latitude: data.latitude,
      longitude: data.longitude,
      amenities: data.amenities,
      isPremium: data.isPremium || false, // Default to false if not provided
      sellerId: user.id,
      createdBy: user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      updatedBy: user.id,
      isNew: data.isNew || false, // Default to false if not provided
    };

    req.body = propertyDTO;
    next();
  } catch (error) {
    console.error("Error creating property DTO:", error);
    return res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
}
