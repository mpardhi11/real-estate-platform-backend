import { UUID } from "node:crypto";
import { Transaction } from "sequelize";
import { db } from "../db/index.js";
import { HttpError } from "../errors/index.js";
import { CreatePropertyDTO } from "../types/properties.types.js";

export async function fetchAllApprovedProperties() {
  try {
    const properties = await db.properties.findAll({
      where: { status: "approved" },
      order: [["createdAt", "DESC"]],
      attributes: { exclude: ["id", "created_by", "deleted_by", "seller_id", "updated_by"] },
    });
    return properties;
  } catch (error) {
    console.error("Error fetching properties:", error);
    throw new HttpError(500, "Failed to fetch properties");
  }
}

export async function fetchPropertyById(propertyId: UUID) {
  try {
    const property = await db.properties.findOne({
      where: { publicId: propertyId, status: "approved" },
      attributes: { exclude: ["created_by", "deleted_by", "seller_id", "updated_by", "id"] },
    });
    return property;
  } catch (error) {
    console.error("Error fetching property by ID:", error);
    throw new HttpError(500, "Failed to fetch property");
  }
}

export async function createProperty(propertyData: CreatePropertyDTO, trx: Transaction) {
  try {
    const newProperty = (await db.properties.create({ ...propertyData }, { transaction: trx })).get({ plain: true });
    return newProperty;
  } catch (error) {
    console.error("Error creating property:", error);
    throw new HttpError(500, "Failed to create property");
  }
}
