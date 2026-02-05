import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface userProfilesAttributes {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  address?: string;
  city?: string;
  state?: string;
  profilePictureUrl?: string;
  businessName?: string;
  paymentStatus?: string;
  verificationData?: object;
  registrationDate: Date;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type userProfilesPk = "id";
export type userProfilesId = userProfiles[userProfilesPk];
export type userProfilesOptionalAttributes =
  | "id"
  | "address"
  | "city"
  | "state"
  | "profilePictureUrl"
  | "businessName"
  | "paymentStatus"
  | "verificationData"
  | "registrationDate"
  | "lastLogin"
  | "createdAt"
  | "updatedAt"
  | "deletedAt";
export type userProfilesCreationAttributes = Optional<userProfilesAttributes, userProfilesOptionalAttributes>;

export class userProfiles extends Model<userProfilesAttributes, userProfilesCreationAttributes> implements userProfilesAttributes {
  id!: number;
  userId!: number;
  firstName!: string;
  lastName!: string;
  address?: string;
  city?: string;
  state?: string;
  profilePictureUrl?: string;
  businessName?: string;
  paymentStatus?: string;
  verificationData?: object;
  registrationDate!: Date;
  lastLogin?: Date;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;
  /*
  // userProfiles belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof userProfiles {
    return userProfiles.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        address: { type: DataTypes.STRING(512), allowNull: true },
        city: { type: DataTypes.STRING(255), allowNull: true },
        state: { type: DataTypes.STRING(255), allowNull: true },
        userId: { field: "user_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" }, unique: "user_profiles_user_id_key" },
        firstName: { field: "first_name", type: DataTypes.STRING(255), allowNull: false },
        lastName: { field: "last_name", type: DataTypes.STRING(255), allowNull: false },
        profilePictureUrl: { field: "profile_picture_url", type: DataTypes.STRING(255), allowNull: true },
        businessName: { field: "business_name", type: DataTypes.STRING(255), allowNull: true },
        paymentStatus: { field: "payment_status", type: DataTypes.STRING(50), allowNull: true },
        verificationData: { field: "verification_data", type: DataTypes.JSONB, allowNull: true },
        registrationDate: { field: "registration_date", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        lastLogin: { field: "last_login", type: DataTypes.DATE, allowNull: true },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: "user_profiles",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "user_profiles_pkey", unique: true, fields: [{ name: "id" }] },
          { name: "user_profiles_user_id_key", unique: true, fields: [{ name: "user_id" }] },
        ],
      },
    );
  }
}
