import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userQuotasAttributes {
  id: number;
  userId: number;
  remainingPostLimit: number;
  remainingPremiumPostLimit: number;
  createdAt: Date;
  updatedAt: Date;
}

export type userQuotasPk = "id";
export type userQuotasId = userQuotas[userQuotasPk];
export type userQuotasOptionalAttributes = "id" | "remainingPostLimit" | "remainingPremiumPostLimit" | "createdAt" | "updatedAt";
export type userQuotasCreationAttributes = Optional<userQuotasAttributes, userQuotasOptionalAttributes>;

export class userQuotas extends Model<userQuotasAttributes, userQuotasCreationAttributes> implements userQuotasAttributes {
  id!: number;
  userId!: number;
  remainingPostLimit!: number;
  remainingPremiumPostLimit!: number;
  createdAt!: Date;
  updatedAt!: Date;
  /*
  // userQuotas belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userQuotas {
    return userQuotas.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" }, unique: "user_quotas_user_id_key" },
        remainingPostLimit: { field: "remaining_post_limit", type: DataTypes.INTEGER, allowNull: false, defaultValue: 10 },
        remainingPremiumPostLimit: { field: "remaining_premium_post_limit", type: DataTypes.INTEGER, allowNull: false, defaultValue: 2 },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "user_quotas",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "user_quotas_pkey", unique: true, fields: [{ name: "id" }] },
          { name: "user_quotas_user_id_key", unique: true, fields: [{ name: "user_id" }] },
        ],
      },
    );
  }
}
