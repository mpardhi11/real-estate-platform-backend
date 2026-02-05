import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface propertyMediaAttributes {
  id: number;
  propertyId: number;
  mediaType: string;
  url: string;
  displayOrder: number;
  createdAt: Date;
}

export type propertyMediaPk = "id";
export type propertyMediaId = propertyMedia[propertyMediaPk];
export type propertyMediaOptionalAttributes = "id" | "displayOrder" | "createdAt";
export type propertyMediaCreationAttributes = Optional<propertyMediaAttributes, propertyMediaOptionalAttributes>;

export class propertyMedia extends Model<propertyMediaAttributes, propertyMediaCreationAttributes> implements propertyMediaAttributes {
  id!: number;
  propertyId!: number;
  mediaType!: string;
  url!: string;
  displayOrder!: number;
  createdAt!: Date;
  /*
  // propertyMedia belongsTo properties via property_id
  property!: properties;
  getProperty!: Sequelize.BelongsToGetAssociationMixin<properties>;
  setProperty!: Sequelize.BelongsToSetAssociationMixin<properties, propertiesId>;
  createProperty!: Sequelize.BelongsToCreateAssociationMixin<properties>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof propertyMedia {
    return propertyMedia.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        url: { type: DataTypes.STRING(255), allowNull: false },
        propertyId: { field: "property_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "properties", key: "id" } },
        mediaType: { field: "media_type", type: DataTypes.STRING(50), allowNull: false },
        displayOrder: { field: "display_order", type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "property_media",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "property_media_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
