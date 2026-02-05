import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userSubscriptionsAttributes {
  id: number;
  userId: number;
  planId: number;
  startsAt: Date;
  endsAt: Date;
  status: string;
  createdAt: Date;
}

export type userSubscriptionsPk = "id";
export type userSubscriptionsId = userSubscriptions[userSubscriptionsPk];
export type userSubscriptionsOptionalAttributes = "id" | "startsAt" | "createdAt";
export type userSubscriptionsCreationAttributes = Optional<userSubscriptionsAttributes, userSubscriptionsOptionalAttributes>;

export class userSubscriptions extends Model<userSubscriptionsAttributes, userSubscriptionsCreationAttributes> implements userSubscriptionsAttributes {
  id!: number;
  userId!: number;
  planId!: number;
  startsAt!: Date;
  endsAt!: Date;
  status!: string;
  createdAt!: Date;
  /*
  // userSubscriptions belongsTo plans via plan_id
  plan!: plans;
  getPlan!: Sequelize.BelongsToGetAssociationMixin<plans>;
  setPlan!: Sequelize.BelongsToSetAssociationMixin<plans, plansId>;
  createPlan!: Sequelize.BelongsToCreateAssociationMixin<plans>;
  // userSubscriptions belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userSubscriptions {
    return userSubscriptions.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        status: { type: DataTypes.STRING(50), allowNull: false },
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        planId: { field: "plan_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "plans", key: "id" } },
        startsAt: { field: "starts_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        endsAt: { field: "ends_at", type: DataTypes.DATE, allowNull: false },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "user_subscriptions",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "user_subscriptions_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
