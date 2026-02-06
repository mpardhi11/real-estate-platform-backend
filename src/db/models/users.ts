import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface usersAttributes {
  id: number;
  publicId?: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  roleId: number;
  accountStatus: "active" | "deactivated" | "banned";
  bannedAt?: Date;
  bannedBy?: number;
  banReason?: string;
  emailVerified: boolean;
  accountVerified: boolean;
  createdBy?: number;
  updatedBy?: number;
  deletedBy?: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export type usersPk = "id";
export type usersId = users[usersPk];
export type usersOptionalAttributes =
  | "id"
  | "publicId"
  | "phone"
  | "accountStatus"
  | "bannedAt"
  | "bannedBy"
  | "banReason"
  | "createdBy"
  | "updatedBy"
  | "deletedBy"
  | "createdAt"
  | "updatedAt"
  | "deletedAt";
export type usersCreationAttributes = Optional<usersAttributes, usersOptionalAttributes>;

export class users extends Model<usersAttributes, usersCreationAttributes> implements usersAttributes {
  id!: number;
  publicId?: string;
  name!: string;
  email!: string;
  phone?: string;
  passwordHash!: string;
  roleId!: number;
  accountStatus!: "active" | "deactivated" | "banned";
  bannedAt?: Date;
  bannedBy?: number;
  banReason?: string;
  emailVerified!: boolean;
  accountVerified!: boolean;
  createdBy?: number;
  updatedBy?: number;
  deletedBy?: number;
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date | null;

  /*
  // users belongsTo roles via role_id
  role!: roles;
  getRole!: Sequelize.BelongsToGetAssociationMixin<roles>;
  setRole!: Sequelize.BelongsToSetAssociationMixin<roles, rolesId>;
  createRole!: Sequelize.BelongsToCreateAssociationMixin<roles>;
  // users hasMany adminActionLogs via actor_id
  admin_action_logs!: adminActionLogs[];
  getAdmin_action_logs!: Sequelize.HasManyGetAssociationsMixin<adminActionLogs>;
  setAdmin_action_logs!: Sequelize.HasManySetAssociationsMixin<adminActionLogs, adminActionLogsId>;
  addAdmin_action_log!: Sequelize.HasManyAddAssociationMixin<adminActionLogs, adminActionLogsId>;
  addAdmin_action_logs!: Sequelize.HasManyAddAssociationsMixin<adminActionLogs, adminActionLogsId>;
  createAdmin_action_log!: Sequelize.HasManyCreateAssociationMixin<adminActionLogs>;
  removeAdmin_action_log!: Sequelize.HasManyRemoveAssociationMixin<adminActionLogs, adminActionLogsId>;
  removeAdmin_action_logs!: Sequelize.HasManyRemoveAssociationsMixin<adminActionLogs, adminActionLogsId>;
  hasAdmin_action_log!: Sequelize.HasManyHasAssociationMixin<adminActionLogs, adminActionLogsId>;
  hasAdmin_action_logs!: Sequelize.HasManyHasAssociationsMixin<adminActionLogs, adminActionLogsId>;
  countAdmin_action_logs!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany properties via created_by
  properties!: properties[];
  getProperties!: Sequelize.HasManyGetAssociationsMixin<properties>;
  setProperties!: Sequelize.HasManySetAssociationsMixin<properties, propertiesId>;
  addProperty!: Sequelize.HasManyAddAssociationMixin<properties, propertiesId>;
  addProperties!: Sequelize.HasManyAddAssociationsMixin<properties, propertiesId>;
  createProperty!: Sequelize.HasManyCreateAssociationMixin<properties>;
  removeProperty!: Sequelize.HasManyRemoveAssociationMixin<properties, propertiesId>;
  removeProperties!: Sequelize.HasManyRemoveAssociationsMixin<properties, propertiesId>;
  hasProperty!: Sequelize.HasManyHasAssociationMixin<properties, propertiesId>;
  hasProperties!: Sequelize.HasManyHasAssociationsMixin<properties, propertiesId>;
  countProperties!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany properties via deleted_by
  deleted_by_properties!: properties[];
  getDeleted_by_properties!: Sequelize.HasManyGetAssociationsMixin<properties>;
  setDeleted_by_properties!: Sequelize.HasManySetAssociationsMixin<properties, propertiesId>;
  addDeleted_by_property!: Sequelize.HasManyAddAssociationMixin<properties, propertiesId>;
  addDeleted_by_properties!: Sequelize.HasManyAddAssociationsMixin<properties, propertiesId>;
  createDeleted_by_property!: Sequelize.HasManyCreateAssociationMixin<properties>;
  removeDeleted_by_property!: Sequelize.HasManyRemoveAssociationMixin<properties, propertiesId>;
  removeDeleted_by_properties!: Sequelize.HasManyRemoveAssociationsMixin<properties, propertiesId>;
  hasDeleted_by_property!: Sequelize.HasManyHasAssociationMixin<properties, propertiesId>;
  hasDeleted_by_properties!: Sequelize.HasManyHasAssociationsMixin<properties, propertiesId>;
  countDeleted_by_properties!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany properties via seller_id
  seller_properties!: properties[];
  getSeller_properties!: Sequelize.HasManyGetAssociationsMixin<properties>;
  setSeller_properties!: Sequelize.HasManySetAssociationsMixin<properties, propertiesId>;
  addSeller_property!: Sequelize.HasManyAddAssociationMixin<properties, propertiesId>;
  addSeller_properties!: Sequelize.HasManyAddAssociationsMixin<properties, propertiesId>;
  createSeller_property!: Sequelize.HasManyCreateAssociationMixin<properties>;
  removeSeller_property!: Sequelize.HasManyRemoveAssociationMixin<properties, propertiesId>;
  removeSeller_properties!: Sequelize.HasManyRemoveAssociationsMixin<properties, propertiesId>;
  hasSeller_property!: Sequelize.HasManyHasAssociationMixin<properties, propertiesId>;
  hasSeller_properties!: Sequelize.HasManyHasAssociationsMixin<properties, propertiesId>;
  countSeller_properties!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany properties via updated_by
  updated_by_properties!: properties[];
  getUpdated_by_properties!: Sequelize.HasManyGetAssociationsMixin<properties>;
  setUpdated_by_properties!: Sequelize.HasManySetAssociationsMixin<properties, propertiesId>;
  addUpdated_by_property!: Sequelize.HasManyAddAssociationMixin<properties, propertiesId>;
  addUpdated_by_properties!: Sequelize.HasManyAddAssociationsMixin<properties, propertiesId>;
  createUpdated_by_property!: Sequelize.HasManyCreateAssociationMixin<properties>;
  removeUpdated_by_property!: Sequelize.HasManyRemoveAssociationMixin<properties, propertiesId>;
  removeUpdated_by_properties!: Sequelize.HasManyRemoveAssociationsMixin<properties, propertiesId>;
  hasUpdated_by_property!: Sequelize.HasManyHasAssociationMixin<properties, propertiesId>;
  hasUpdated_by_properties!: Sequelize.HasManyHasAssociationsMixin<properties, propertiesId>;
  countUpdated_by_properties!: Sequelize.HasManyCountAssociationsMixin;
  // users belongsToMany properties via user_id and property_id
  property_id_properties!: properties[];
  getProperty_id_properties!: Sequelize.BelongsToManyGetAssociationsMixin<properties>;
  setProperty_id_properties!: Sequelize.BelongsToManySetAssociationsMixin<properties, propertiesId>;
  addProperty_id_property!: Sequelize.BelongsToManyAddAssociationMixin<properties, propertiesId>;
  addProperty_id_properties!: Sequelize.BelongsToManyAddAssociationsMixin<properties, propertiesId>;
  createProperty_id_property!: Sequelize.BelongsToManyCreateAssociationMixin<properties>;
  removeProperty_id_property!: Sequelize.BelongsToManyRemoveAssociationMixin<properties, propertiesId>;
  removeProperty_id_properties!: Sequelize.BelongsToManyRemoveAssociationsMixin<properties, propertiesId>;
  hasProperty_id_property!: Sequelize.BelongsToManyHasAssociationMixin<properties, propertiesId>;
  hasProperty_id_properties!: Sequelize.BelongsToManyHasAssociationsMixin<properties, propertiesId>;
  countProperty_id_properties!: Sequelize.BelongsToManyCountAssociationsMixin;
  // users hasMany propertyAppointments via buyer_id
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
  // users hasMany propertyAppointments via created_by
  created_by_property_appointments!: propertyAppointments[];
  getCreated_by_property_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setCreated_by_property_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addCreated_by_property_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addCreated_by_property_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createCreated_by_property_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeCreated_by_property_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeCreated_by_property_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasCreated_by_property_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasCreated_by_property_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countCreated_by_property_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany propertyAppointments via deleted_by
  deleted_by_property_appointments!: propertyAppointments[];
  getDeleted_by_property_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setDeleted_by_property_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addDeleted_by_property_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addDeleted_by_property_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createDeleted_by_property_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeDeleted_by_property_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeDeleted_by_property_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasDeleted_by_property_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasDeleted_by_property_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countDeleted_by_property_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany propertyAppointments via follow_up_agent_id
  follow_up_agent_property_appointments!: propertyAppointments[];
  getFollow_up_agent_property_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setFollow_up_agent_property_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addFollow_up_agent_property_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addFollow_up_agent_property_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createFollow_up_agent_property_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeFollow_up_agent_property_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeFollow_up_agent_property_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasFollow_up_agent_property_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasFollow_up_agent_property_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countFollow_up_agent_property_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany propertyAppointments via seller_id
  seller_property_appointments!: propertyAppointments[];
  getSeller_property_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setSeller_property_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addSeller_property_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addSeller_property_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createSeller_property_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeSeller_property_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeSeller_property_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasSeller_property_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasSeller_property_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countSeller_property_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany propertyAppointments via updated_by
  updated_by_property_appointments!: propertyAppointments[];
  getUpdated_by_property_appointments!: Sequelize.HasManyGetAssociationsMixin<propertyAppointments>;
  setUpdated_by_property_appointments!: Sequelize.HasManySetAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  addUpdated_by_property_appointment!: Sequelize.HasManyAddAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  addUpdated_by_property_appointments!: Sequelize.HasManyAddAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  createUpdated_by_property_appointment!: Sequelize.HasManyCreateAssociationMixin<propertyAppointments>;
  removeUpdated_by_property_appointment!: Sequelize.HasManyRemoveAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  removeUpdated_by_property_appointments!: Sequelize.HasManyRemoveAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  hasUpdated_by_property_appointment!: Sequelize.HasManyHasAssociationMixin<propertyAppointments, propertyAppointmentsId>;
  hasUpdated_by_property_appointments!: Sequelize.HasManyHasAssociationsMixin<propertyAppointments, propertyAppointmentsId>;
  countUpdated_by_property_appointments!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany propertyViews via user_id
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
  // users hasMany userNotificationLogs via user_id
  user_notification_logs!: userNotificationLogs[];
  getUser_notification_logs!: Sequelize.HasManyGetAssociationsMixin<userNotificationLogs>;
  setUser_notification_logs!: Sequelize.HasManySetAssociationsMixin<userNotificationLogs, userNotificationLogsId>;
  addUser_notification_log!: Sequelize.HasManyAddAssociationMixin<userNotificationLogs, userNotificationLogsId>;
  addUser_notification_logs!: Sequelize.HasManyAddAssociationsMixin<userNotificationLogs, userNotificationLogsId>;
  createUser_notification_log!: Sequelize.HasManyCreateAssociationMixin<userNotificationLogs>;
  removeUser_notification_log!: Sequelize.HasManyRemoveAssociationMixin<userNotificationLogs, userNotificationLogsId>;
  removeUser_notification_logs!: Sequelize.HasManyRemoveAssociationsMixin<userNotificationLogs, userNotificationLogsId>;
  hasUser_notification_log!: Sequelize.HasManyHasAssociationMixin<userNotificationLogs, userNotificationLogsId>;
  hasUser_notification_logs!: Sequelize.HasManyHasAssociationsMixin<userNotificationLogs, userNotificationLogsId>;
  countUser_notification_logs!: Sequelize.HasManyCountAssociationsMixin;
  // users hasOne userNotificationSettings via user_id
  user_notification_setting!: userNotificationSettings;
  getUser_notification_setting!: Sequelize.HasOneGetAssociationMixin<userNotificationSettings>;
  setUser_notification_setting!: Sequelize.HasOneSetAssociationMixin<userNotificationSettings, userNotificationSettingsId>;
  createUser_notification_setting!: Sequelize.HasOneCreateAssociationMixin<userNotificationSettings>;
  // users hasOne userProfiles via user_id
  user_profile!: userProfiles;
  getUser_profile!: Sequelize.HasOneGetAssociationMixin<userProfiles>;
  setUser_profile!: Sequelize.HasOneSetAssociationMixin<userProfiles, userProfilesId>;
  createUser_profile!: Sequelize.HasOneCreateAssociationMixin<userProfiles>;
  // users hasOne userQuotas via user_id
  user_quotum!: userQuotas;
  getUser_quotum!: Sequelize.HasOneGetAssociationMixin<userQuotas>;
  setUser_quotum!: Sequelize.HasOneSetAssociationMixin<userQuotas, userQuotasId>;
  createUser_quotum!: Sequelize.HasOneCreateAssociationMixin<userQuotas>;
  // users hasMany userSavedProperties via user_id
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
  // users hasMany userSubscriptions via user_id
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
  countUser_subscriptions!: Sequelize.HasManyCountAssociationsMixin;
  // users belongsTo users via banned_by
  banned_by_user!: users;
  getBanned_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setBanned_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createBanned_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // users belongsTo users via created_by
  created_by_user!: users;
  getCreated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setCreated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createCreated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // users belongsTo users via deleted_by
  deleted_by_user!: users;
  getDeleted_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setDeleted_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createDeleted_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // users belongsTo users via updated_by
  updated_by_user!: users;
  getUpdated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUpdated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUpdated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof users {
    return users.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        name: { type: DataTypes.STRING(255), allowNull: false },
        email: { type: DataTypes.STRING(255), allowNull: false, unique: "users_email_key" },
        phone: { type: DataTypes.STRING(20), allowNull: true },
        publicId: { field: "public_id", type: DataTypes.UUID, allowNull: true, defaultValue: DataTypes.UUIDV4 },
        passwordHash: { field: "password_hash", type: DataTypes.STRING(255), allowNull: false },
        roleId: { field: "role_id", type: DataTypes.INTEGER, allowNull: false, references: { model: "roles", key: "id" } },
        accountStatus: { field: "account_status", type: DataTypes.ENUM("active", "deactivated", "banned"), allowNull: false, defaultValue: "active" },
        bannedAt: { field: "banned_at", type: DataTypes.DATE, allowNull: true },
        bannedBy: { field: "banned_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        banReason: { field: "ban_reason", type: DataTypes.TEXT, allowNull: true },
        emailVerified: { field: "email_verified", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        accountVerified: { field: "account_verified", type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        createdBy: { field: "created_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        updatedBy: { field: "updated_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        deletedBy: { field: "deleted_by", type: DataTypes.INTEGER, allowNull: true, references: { model: "users", key: "id" } },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        updatedAt: { field: "updated_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
        deletedAt: { field: "deleted_at", type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: "users",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "users_email_key", unique: true, fields: [{ name: "email" }] },
          { name: "users_pkey", unique: true, fields: [{ name: "id" }] },
        ],
      },
    );
  }
}
