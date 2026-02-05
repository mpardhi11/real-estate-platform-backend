import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface propertiesAttributes {
  id: number;
  publicId: string;
  sellerId: number;
  title: string;
  type: string;
  isNew: boolean;
  faq?: object;
  description?: string;
  price: number;
  configuration?: object;
  city: string;
  locality: string;
  state: string;
  budgetMin?: number;
  budgetMax?: number;
  possessionDate?: string;
  amenities?: object;
  sampleVideoUrl?: string;
  buildingVideoUrl?: string;
  samplePhotos?: object;
  latitude?: number;
  longitude?: number;
  isPremium: boolean;
  status: "pending" | "approved" | "rejected" | "in_progress" | "needs_action";
  approvedAt?: Date;
  rejectedAt?: Date;
  remarks?: object;
  adminSellerChat?: object;
  createdBy: number;
  updatedBy: number;
  deletedBy?: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type propertiesPk = "id";
export type propertiesId = properties[propertiesPk];
export type propertiesOptionalAttributes =
  | "id"
  | "publicId"
  | "faq"
  | "description"
  | "configuration"
  | "budgetMin"
  | "budgetMax"
  | "possessionDate"
  | "amenities"
  | "sampleVideoUrl"
  | "buildingVideoUrl"
  | "samplePhotos"
  | "latitude"
  | "longitude"
  | "status"
  | "approvedAt"
  | "rejectedAt"
  | "remarks"
  | "adminSellerChat"
  | "deletedBy"
  | "createdAt"
  | "updatedAt"
  | "deletedAt";
export type propertiesCreationAttributes = Optional<propertiesAttributes, propertiesOptionalAttributes>;

export class properties extends Model<propertiesAttributes, propertiesCreationAttributes> implements propertiesAttributes {
  id!: number;
  publicId!: string;
  sellerId!: number;
  title!: string;
  type!: string;
  isNew!: boolean;
  faq?: object;
  description?: string;
  price!: number;
  configuration?: object;
  city!: string;
  locality!: string;
  state!: string;
  budgetMin?: number;
  budgetMax?: number;
  possessionDate?: string;
  amenities?: object;
  sampleVideoUrl?: string;
  buildingVideoUrl?: string;
  samplePhotos?: object;
  latitude?: number;
  longitude?: number;
  isPremium!: boolean;
  status!: "pending" | "approved" | "rejected" | "in_progress" | "needs_action";
  approvedAt?: Date;
  rejectedAt?: Date;
  remarks?: object;
  adminSellerChat?: object;
  createdBy!: number;
  updatedBy!: number;
  deletedBy?: number;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;

  /*
  // properties hasMany propertyAppointments via property_id
  property_appointments!: propertyAppointments[];
  getProperty_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setProperty_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addProperty_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addProperty_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createProperty_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeProperty_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeProperty_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasProperty_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasProperty_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countProperty_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // properties hasMany propertyMedia via property_id
  property_media!: propertyMedia[];
  getProperty_media!: Sequelize.HasManyGetAssociationsMixin<propertyMedia>;
  setProperty_media!: Sequelize.HasManySetAssociationsMixin<propertyMedia, propertyMediaId>;
  addProperty_medium!: Sequelize.HasManyAddAssociationMixin<propertyMedia, propertyMediaId>;
  addProperty_media!: Sequelize.HasManyAddAssociationsMixin<propertyMedia, propertyMediaId>;
  createProperty_medium!: Sequelize.HasManyCreateAssociationMixin<propertyMedia>;
  removeProperty_medium!: Sequelize.HasManyRemoveAssociationMixin<propertyMedia, propertyMediaId>;
  removeProperty_media!: Sequelize.HasManyRemoveAssociationsMixin<propertyMedia, propertyMediaId>;
  hasProperty_medium!: Sequelize.HasManyHasAssociationMixin<propertyMedia, propertyMediaId>;
  hasProperty_media!: Sequelize.HasManyHasAssociationsMixin<propertyMedia, propertyMediaId>;
  countProperty_media!: Sequelize.HasManyCountAssociationsMixin;
  // properties hasMany propertyViews via property_id
  property_views!: propertyViews[];
  getProperty_views!: Sequelize.HasManyGetAssociationsMixin<propertyViews>;
  setProperty_views!: Sequelize.HasManySetAssociationsMixin<propertyViews, propertyViewsId>;
  addProperty_view!: Sequelize.HasManyAddAssociationMixin<propertyViews, propertyViewsId>;
  addProperty_views!: Sequelize.HasManyAddAssociationsMixin<propertyViews, propertyViewsId>;
  createProperty_view!: Sequelize.HasManyCreateAssociationMixin<propertyViews>;
  removeProperty_view!: Sequelize.HasManyRemoveAssociationMixin<propertyViews, propertyViewsId>;
  removeProperty_views!: Sequelize.HasManyRemoveAssociationsMixin<propertyViews, propertyViewsId>;
  hasProperty_view!: Sequelize.HasManyHasAssociationMixin<propertyViews, propertyViewsId>;
  hasProperty_views!: Sequelize.HasManyHasAssociationsMixin<propertyViews, propertyViewsId>;
  countProperty_views!: Sequelize.HasManyCountAssociationsMixin;
  // properties hasMany userSavedProperties via property_id
  user_saved_properties!: userSavedProperties[];
  getUser_saved_properties!: Sequelize.HasManyGetAssociationsMixin<userSavedProperties>;
  setUser_saved_properties!: Sequelize.HasManySetAssociationsMixin<userSavedProperties, userSavedPropertiesId>;
  addUser_saved_property!: Sequelize.HasManyAddAssociationMixin<userSavedProperties, userSavedPropertiesId>;
  addUser_saved_properties!: Sequelize.HasManyAddAssociationsMixin<userSavedProperties, userSavedPropertiesId>;
  createUser_saved_property!: Sequelize.HasManyCreateAssociationMixin<userSavedProperties>;
  removeUser_saved_property!: Sequelize.HasManyRemoveAssociationMixin<userSavedProperties, userSavedPropertiesId>;
  removeUser_saved_properties!: Sequelize.HasManyRemoveAssociationsMixin<userSavedProperties, userSavedPropertiesId>;
  hasUser_saved_property!: Sequelize.HasManyHasAssociationMixin<userSavedProperties, userSavedPropertiesId>;
  hasUser_saved_properties!: Sequelize.HasManyHasAssociationsMixin<userSavedProperties, userSavedPropertiesId>;
  countUser_saved_properties!: Sequelize.HasManyCountAssociationsMixin;
  // properties belongsToMany users via property_id and user_id
  user_id_users!: users[];
  getUser_id_users!: Sequelize.BelongsToManyGetAssociationsMixin<users>;
  setUser_id_users!: Sequelize.BelongsToManySetAssociationsMixin<users, usersId>;
  addUser_id_user!: Sequelize.BelongsToManyAddAssociationMixin<users, usersId>;
  addUser_id_users!: Sequelize.BelongsToManyAddAssociationsMixin<users, usersId>;
  createUser_id_user!: Sequelize.BelongsToManyCreateAssociationMixin<users>;
  removeUser_id_user!: Sequelize.BelongsToManyRemoveAssociationMixin<users, usersId>;
  removeUser_id_users!: Sequelize.BelongsToManyRemoveAssociationsMixin<users, usersId>;
  hasUser_id_user!: Sequelize.BelongsToManyHasAssociationMixin<users, usersId>;
  hasUser_id_users!: Sequelize.BelongsToManyHasAssociationsMixin<users, usersId>;
  countUser_id_users!: Sequelize.BelongsToManyCountAssociationsMixin;
  // properties belongsTo users via created_by
  created_by_user!: users;
  getCreated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setCreated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createCreated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // properties belongsTo users via deleted_by
  deleted_by_user!: users;
  getDeleted_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setDeleted_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createDeleted_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // properties belongsTo users via seller_id
  seller!: users;
  getSeller!: Sequelize.BelongsToGetAssociationMixin<users>;
  setSeller!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createSeller!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // properties belongsTo users via updated_by
  updated_by_user!: users;
  getUpdated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUpdated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUpdated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof properties {
    return properties.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        amenities: { type: DataTypes.JSONB, allowNull: true },
        city: { type: DataTypes.STRING(255), allowNull: false },
        configuration: { type: DataTypes.JSONB, allowNull: true },
        description: { type: DataTypes.TEXT, allowNull: true },
        faq: { type: DataTypes.JSONB, allowNull: true },
        latitude: { type: DataTypes.DECIMAL, allowNull: true },
        locality: { type: DataTypes.STRING(255), allowNull: false },
        longitude: { type: DataTypes.DECIMAL, allowNull: true },
        price: { type: DataTypes.DECIMAL, allowNull: false },
        remarks: { type: DataTypes.JSONB, allowNull: true },
        state: { type: DataTypes.STRING(255), allowNull: false },
        status: { type: DataTypes.ENUM("pending", "approved", "rejected", "in_progress", "needs_action"), allowNull: false, defaultValue: "pending" },
        title: { type: DataTypes.STRING(255), allowNull: false },
        type: { type: DataTypes.STRING(50), allowNull: false },

        publicId: { field: "public_id", type: DataTypes.UUID, allowNull: false, defaultValue: DataTypes.UUIDV4 },
        adminSellerChat: { field: "admin_seller_chat", type: DataTypes.JSONB, allowNull: true },
        approvedAt: { field: "approved_at", type: DataTypes.DATE, allowNull: true },
        budgetMax: { field: "budget_max", type: DataTypes.DECIMAL, allowNull: true },
        budgetMin: { field: "budget_min", type: DataTypes.DECIMAL, allowNull: true },
        buildingVideoUrl: { field: "building_video_url", type: DataTypes.STRING(255), allowNull: true },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        createdBy: { field: "created_by", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
        deletedBy: { field: "deleted_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        isNew: { field: "is_new", type: DataTypes.BOOLEAN, allowNull: false },
        isPremium: { field: "is_premium", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        possessionDate: { field: "possession_date", type: DataTypes.DATEONLY, allowNull: true },
        rejectedAt: { field: "rejected_at", type: DataTypes.DATE, allowNull: true },
        samplePhotos: { field: "sample_photos", type: DataTypes.JSONB, allowNull: true },
        sampleVideoUrl: { field: "sample_video_url", type: DataTypes.STRING(255), allowNull: true },
        sellerId: { field: "seller_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedBy: { field: "updated_by", type: DataTypes.INTEGER, allowNull: false, references: { model: "users", key: "id" } },
      },
      {
        sequelize,
        tableName: "properties",
        schema: "public",
        timestamps: false,
        indexes: [{ name: "properties_pkey", unique: true, fields: [{ name: "id" }] }],
      },
    );
  }
}
