import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface adminActionLogsAttributes {
  id: number;
  actorId: number;
  actionType: string;
  targetEntity: object;
  ipAddress?: string;
  userAgent?: string;
  performedAt: Date;
}

export type adminActionLogsPk = "id";
export type adminActionLogsId = adminActionLogs[adminActionLogsPk];
export type adminActionLogsOptionalAttributes = "id" | "ipAddress" | "userAgent" | "performedAt";
export type adminActionLogsCreationAttributes = Optional<adminActionLogsAttributes, adminActionLogsOptionalAttributes>;

export class adminActionLogs extends Model<adminActionLogsAttributes, adminActionLogsCreationAttributes> implements adminActionLogsAttributes {
  id!: number;
  actorId!: number;
  actionType!: string;
  targetEntity!: object;
  ipAddress?: string;
  userAgent?: string;
  performedAt!: Date;

  /*   // adminActionLogs belongsTo users via actor_id
  actor!: users;
  getActor!: Sequelize.BelongsToGetAssociationMixin<users>;
  setActor!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createActor!: Sequelize.BelongsToCreateAssociationMixin<users>;
 */
  static initModel(sequelize: Sequelize.Sequelize): typeof adminActionLogs {
    return adminActionLogs.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        actorId: { field: "actor_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        actionType: { field: "action_type", type: DataTypes.STRING(255), allowNull: false },
        targetEntity: { field: "target_entity", type: DataTypes.JSONB, allowNull: false },
        ipAddress: { field: "ip_address", type: DataTypes.INET, allowNull: true },
        userAgent: { field: "user_agent", type: DataTypes.TEXT, allowNull: true },
        performedAt: { field: "performed_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "admin_action_logs",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "admin_action_logs_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
