import { Request, Response } from "express";
import { UUID } from "node:crypto";
import { sq } from "../db/index.js";
import { HttpError } from "../errors/index.js";
import { AuthenticatedRequest } from "../middlewares/index.js";
import * as propertyService from "../services/properties.service.js";
import { decrementUserPostLimit } from "../services/user.service.js";
import { CreatePropertyDTO } from "../types/properties.types.js";

export async function getAllApprovedProperties(req: Request, res: Response): Promise<Response> {
  try {
    const properties = await propertyService.fetchAllApprovedProperties();
    return res.json({ status: "success", message: "Properties fetched successfully", data: properties });
  } catch (error) {
    console.error("Error fetching properties:", error);
    return res.status((error as HttpError)?.statusCode || 500).json({ status: "error", message: "Internal Server Error" });
  }
}

export async function getPropertyById(req: Request, res: Response): Promise<Response> {
  const propertyId = req.params.id as UUID;
  try {
    const property = await propertyService.fetchPropertyById(propertyId);
    if (!property) {
      return res.status(404).json({ status: "error", message: "Property not found" });
    }
    return res.json({ status: "success", message: "Property fetched successfully", data: property });
  } catch (error) {
    console.error("Error fetching property:", error);
    return res.status((error as HttpError)?.statusCode || 500).json({ status: "error", message: "Internal Server Error" });
  }
}

export async function crateProperty(req: Request, res: Response): Promise<Response> {
  const propertyData: CreatePropertyDTO = req.body;
  const user = (req as AuthenticatedRequest).user;
  const trx = await sq.transaction();
  try {
    // Step1 - Create the property
    const newProperty = await propertyService.createProperty(propertyData, trx);
    // Step2 - Insert new media records in media table
    // TODO: We will implement media upload functionality in future, for now we will just create empty media records for the property

    // Step3 - Decrement the user's remaining post limit in user_quotas table
    await decrementUserPostLimit(user.id, trx);

    await trx.commit();
    return res.status(201).json({ status: "success", message: "Property created successfully", data: newProperty });
  } catch (error) {
    await trx.rollback();
    console.error("Error creating property:", error);
    return res.status((error as HttpError)?.statusCode || 500).json({ status: "error", message: "Internal Server Error" });
  }
}
