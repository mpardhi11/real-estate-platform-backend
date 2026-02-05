import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userNotificationLogsAttributes {
  id: number;
  userId: number;
  notificationChannel: "email" | "phone" | "in_app" | "whatsapp";
  notificationType:
    | "property_approval"
    | "property_rejection"
    | "new_appointment"
    | "appointment_update"
    | "appointment_cancellation"
    | "new_message"
    | "follow_up_reminder";
  content: object;
  status: string;
  sentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type userNotificationLogsPk = "id";
export type userNotificationLogsId = userNotificationLogs[userNotificationLogsPk];
export type userNotificationLogsOptionalAttributes = "id" | "sentAt" | "createdAt" | "updatedAt" | "deletedAt";
export type userNotificationLogsCreationAttributes = Optional<userNotificationLogsAttributes, userNotificationLogsOptionalAttributes>;

export class userNotificationLogs
  extends Model<userNotificationLogsAttributes, userNotificationLogsCreationAttributes>
  implements userNotificationLogsAttributes
{
  id!: number;
  userId!: number;
  notificationChannel!: "email" | "phone" | "in_app" | "whatsapp";
  notificationType!:
    | "property_approval"
    | "property_rejection"
    | "new_appointment"
    | "appointment_update"
    | "appointment_cancellation"
    | "new_message"
    | "follow_up_reminder";
  content!: object;
  status!: string;
  sentAt?: Date;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;

  /*
  // userNotificationLogs belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userNotificationLogs {
    return userNotificationLogs.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        notificationChannel: { field: "notification_channel", type: DataTypes.ENUM("email", "phone", "in_app", "whatsapp"), allowNull: false },
        notificationType: {
          field: "notification_type",
          type: DataTypes.ENUM(
            "property_approval",
            "property_rejection",
            "new_appointment",
            "appointment_update",
            "appointment_cancellation",
            "new_message",
            "follow_up_reminder",
          ),
          allowNull: false,
        },
        content: { type: DataTypes.JSONB, allowNull: false },
        status: { type: DataTypes.STRING(20), allowNull: false },
        sentAt: { field: "sent_at", type: DataTypes.DATE, allowNull: true },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: "user_notification_logs",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "user_notification_logs_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
