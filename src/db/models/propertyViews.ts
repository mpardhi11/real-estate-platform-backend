import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface propertyViewsAttributes {
  id: number;
  propertyId: number;
  userId?: number;
  viewedAt: Date;
}

export type propertyViewsPk = "id";
export type propertyViewsId = propertyViews[propertyViewsPk];
export type propertyViewsOptionalAttributes = "id" | "userId" | "viewedAt";
export type propertyViewsCreationAttributes = Optional<propertyViewsAttributes, propertyViewsOptionalAttributes>;

export class propertyViews extends Model<propertyViewsAttributes, propertyViewsCreationAttributes> implements propertyViewsAttributes {
  id!: number;
  propertyId!: number;
  userId?: number;
  viewedAt!: Date;
  /*
  // propertyViews belongsTo properties via property_id
  property!: properties;
  getProperty!: Sequelize.BelongsToGetAssociationMixin<properties>;
  setProperty!: Sequelize.BelongsToSetAssociationMixin<properties, propertiesId>;
  createProperty!: Sequelize.BelongsToCreateAssociationMixin<properties>;
  // propertyViews belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof propertyViews {
    return propertyViews.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        propertyId: { field: "property_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "properties", key: "id" } },
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        viewedAt: { field: "viewed_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "property_views",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "property_views_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
