import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userSavedPropertiesAttributes {
  userId: number;
  propertyId: number;
  createdAt: Date;
}

export type userSavedPropertiesPk = "userId" | "propertyId";
export type userSavedPropertiesId = userSavedProperties[userSavedPropertiesPk];
export type userSavedPropertiesOptionalAttributes = "createdAt";
export type userSavedPropertiesCreationAttributes = Optional<userSavedPropertiesAttributes, userSavedPropertiesOptionalAttributes>;

export class userSavedProperties extends Model<userSavedPropertiesAttributes, userSavedPropertiesCreationAttributes> implements userSavedPropertiesAttributes {
  userId!: number;
  propertyId!: number;
  createdAt!: Date;

  /*
  // userSavedProperties belongsTo properties via property_id
  property!: properties;
  getProperty!: Sequelize.BelongsToGetAssociationMixin<properties>;
  setProperty!: Sequelize.BelongsToSetAssociationMixin<properties, propertiesId>;
  createProperty!: Sequelize.BelongsToCreateAssociationMixin<properties>;
  // userSavedProperties belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userSavedProperties {
    return userSavedProperties.init(
      {
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: false, primaryKey: true, references: { model: "users", key: "id" } },
        propertyId: { field: "property_id", type: DataTypes.INTEGER, allowNull: false, primaryKey: true, references: { model: "properties", key: "id" } },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "user_saved_properties",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "user_saved_properties_pkey", unique: true, fields: [{ name: "user_id" }, { name: "property_id" }] }],
      },
    );
  }
}
