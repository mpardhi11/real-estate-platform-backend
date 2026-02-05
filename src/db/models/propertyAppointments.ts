import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface propertyAppointmentsAttributes {
  id: number;
  publicId: string;
  propertyId: number;
  sellerId: number;
  buyerId: number;
  appointmentType: "video_call" | "onsite_visit" | "phone_call";
  appointmentDatetime: Date;
  status: "scheduled" | "completed" | "cancelled" | "rescheduled";
  approvedByBuyer: boolean;
  approvedBySeller: boolean;
  followUpAgentId?: number;
  buyerSellerChat?: object;
  remarks?: object;
  createdBy: number;
  updatedBy: number;
  deletedBy?: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type propertyAppointmentsPk = "id";
export type propertyAppointmentsId = propertyAppointments[propertyAppointmentsPk];
export type propertyAppointmentsOptionalAttributes =
  | "id"
  | "publicId"
  | "status"
  | "followUpAgentId"
  | "buyerSellerChat"
  | "remarks"
  | "deletedBy"
  | "createdAt"
  | "updatedAt"
  | "deletedAt";
export type propertyAppointmentsCreationAttributes = Optional<propertyAppointmentsAttributes, propertyAppointmentsOptionalAttributes>;

export class propertyAppointments
  extends Model<propertyAppointmentsAttributes, propertyAppointmentsCreationAttributes>
  implements propertyAppointmentsAttributes
{
  id!: number;
  publicId!: string;
  propertyId!: number;
  sellerId!: number;
  buyerId!: number;
  appointmentType!: "video_call" | "onsite_visit" | "phone_call";
  appointmentDatetime!: Date;
  status!: "scheduled" | "completed" | "cancelled" | "rescheduled";
  approvedByBuyer!: boolean;
  approvedBySeller!: boolean;
  followUpAgentId?: number;
  buyerSellerChat?: object;
  remarks?: object;
  createdBy!: number;
  updatedBy!: number;
  deletedBy?: number;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;

  /*
  // propertyAppointments belongsTo properties via property_id
  property!: properties;
  getProperty!: Sequelize.BelongsToGetAssociationMixin<properties>;
  setProperty!: Sequelize.BelongsToSetAssociationMixin<properties, propertiesId>;
  createProperty!: Sequelize.BelongsToCreateAssociationMixin<properties>;
  // propertyAppointments belongsTo users via buyer_id
  buyer!: users;
  getBuyer!: Sequelize.BelongsToGetAssociationMixin<users>;
  setBuyer!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createBuyer!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // propertyAppointments belongsTo users via created_by
  created_by_user!: users;
  getCreated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setCreated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createCreated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // propertyAppointments belongsTo users via deleted_by
  deleted_by_user!: users;
  getDeleted_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setDeleted_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createDeleted_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // propertyAppointments belongsTo users via follow_up_agent_id
  follow_up_agent!: users;
  getFollow_up_agent!: Sequelize.BelongsToGetAssociationMixin<users>;
  setFollow_up_agent!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createFollow_up_agent!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // propertyAppointments belongsTo users via seller_id
  seller!: users;
  getSeller!: Sequelize.BelongsToGetAssociationMixin<users>;
  setSeller!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createSeller!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // propertyAppointments belongsTo users via updated_by
  updated_by_user!: users;
  getUpdated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUpdated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUpdated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof propertyAppointments {
    return propertyAppointments.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        status: { type: DataTypes.ENUM("scheduled", "completed", "cancelled", "rescheduled"), allowNull: false, defaultValue: "scheduled" },
        remarks: { type: DataTypes.JSONB, allowNull: true },
        propertyId: { field: "property_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "properties", key: "id" } },
        sellerId: { field: "seller_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        buyerId: { field: "buyer_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        appointmentType: { field: "appointment_type", type: DataTypes.ENUM("video_call", "onsite_visit", "phone_call"), allowNull: false },
        appointmentDatetime: { field: "appointment_datetime", type: DataTypes.DATE, allowNull: false },
        approvedByBuyer: { field: "approved_by_buyer", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        approvedBySeller: { field: "approved_by_seller", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        followUpAgentId: { field: "follow_up_agent_id", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        buyerSellerChat: { field: "buyer_seller_chat", type: DataTypes.JSONB, allowNull: true },
        publicId: { field: "public_id", type: DataTypes.UUID, allowNull: false, defaultValue: DataTypes.UUIDV4 },
        createdBy: { field: "created_by", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        updatedBy: { field: "updated_by", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        deletedBy: { field: "deleted_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: "property_appointments",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "property_appointments_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
