import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface plansAttributes {
  id: number;
  code: string;
  durationDays: number;
  totalPosts: number;
  premiumPosts: number;
  price: number;
  createdAt: Date;
}

export type plansPk = "id";
export type plansId = plans[plansPk];
export type plansOptionalAttributes = "id" | "createdAt";
export type plansCreationAttributes = Optional<plansAttributes, plansOptionalAttributes>;

export class plans extends Model<plansAttributes, plansCreationAttributes> implements plansAttributes {
  id!: number;
  code!: string;
  durationDays!: number;
  totalPosts!: number;
  premiumPosts!: number;
  price!: number;
  createdAt!: Date;
  /* 
  // plans hasMany userSubscriptions via plan_id
  user_subscriptions!: userSubscriptions[];
  getUser_subscriptions!: Sequelize.HasManyGetAssociationsMixin<userSubscriptions>;
  setUser_subscriptions!: Sequelize.HasManySetAssociationsMixin<userSubscriptions, userSubscriptionsId>;
  addUser_subscription!: Sequelize.HasManyAddAssociationMixin<userSubscriptions, userSubscriptionsId>;
  addUser_subscriptions!: Sequelize.HasManyAddAssociationsMixin<userSubscriptions, userSubscriptionsId>;
  createUser_subscription!: Sequelize.HasManyCreateAssociationMixin<userSubscriptions>;
  removeUser_subscription!: Sequelize.HasManyRemoveAssociationMixin<userSubscriptions, userSubscriptionsId>;
  removeUser_subscriptions!: Sequelize.HasManyRemoveAssociationsMixin<userSubscriptions, userSubscriptionsId>;
  hasUser_subscription!: Sequelize.HasManyHasAssociationMixin<userSubscriptions, userSubscriptionsId>;
  hasUser_subscriptions!: Sequelize.HasManyHasAssociationsMixin<userSubscriptions, userSubscriptionsId>;
  countUser_subscriptions!: Sequelize.HasManyCountAssociationsMixin; */

  static initModel(sequelize: Sequelize.Sequelize): typeof plans {
    return plans.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        code: { type: DataTypes.STRING(50), allowNull: false, unique: "plans_code_key" },
        durationDays: { field: "duration_days", type: DataTypes.INTEGER, allowNull: false },
        totalPosts: { field: "total_posts", type: DataTypes.INTEGER, allowNull: false },
        premiumPosts: { field: "premium_posts", type: DataTypes.INTEGER, allowNull: false },
        price: { field: "price", type: DataTypes.DECIMAL, allowNull: false },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "plans",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "plans_code_key", unique: true, fields: [{ name: "code" }] },
          { name: "plans_pkey", unique: true, fields: [{ name: "id" }] },
        ],
      },
    );
  }
}
