import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userNotificationSettingsAttributes {
  id: number;
  userId: number;
  isEmailNotificationEnabled: boolean;
  isSmsNotificationEnabled: boolean;
  isInAppNotificationEnabled: boolean;
  isWhatsappNotificationEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type userNotificationSettingsPk = "id";
export type userNotificationSettingsId = userNotificationSettings[userNotificationSettingsPk];
export type userNotificationSettingsOptionalAttributes =
  | "id"
  | "isEmailNotificationEnabled"
  | "isInAppNotificationEnabled"
  | "isWhatsappNotificationEnabled"
  | "createdAt"
  | "updatedAt"
  | "deletedAt";
export type userNotificationSettingsCreationAttributes = Optional<userNotificationSettingsAttributes, userNotificationSettingsOptionalAttributes>;

export class userNotificationSettings
  extends Model<userNotificationSettingsAttributes, userNotificationSettingsCreationAttributes>
  implements userNotificationSettingsAttributes
{
  id!: number;
  userId!: number;
  isEmailNotificationEnabled!: boolean;
  isSmsNotificationEnabled!: boolean;
  isInAppNotificationEnabled!: boolean;
  isWhatsappNotificationEnabled!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;

  /*
  // userNotificationSettings belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userNotificationSettings {
    return userNotificationSettings.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        userId: {
          field: "user_id",
          type: DataTypes.INTEGER,
          allowNull: false,
          references: { model: "users", key: "id" },
          unique: "user_notification_settings_user_id_key",
        },
        isEmailNotificationEnabled: { field: "is_email_notification_enabled", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
        isSmsNotificationEnabled: { field: "is_sms_notification_enabled", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        isInAppNotificationEnabled: { field: "is_in_app_notification_enabled", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
        isWhatsappNotificationEnabled: { field: "is_whatsapp_notification_enabled", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: "user_notification_settings",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "user_notification_settings_pkey", unique: true, fields: [{ name: "id" }] },
          { name: "user_notification_settings_user_id_key", unique: true, fields: [{ name: "user_id" }] },
        ],
      },
    );
  }
}
