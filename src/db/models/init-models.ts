import type { Sequelize } from "sequelize";
import type { adminActionLogsAttributes, adminActionLogsCreationAttributes } from "./adminActionLogs.js";
import { adminActionLogs as _adminActionLogs } from "./adminActionLogs.js";
import type { plansAttributes, plansCreationAttributes } from "./plans.js";
import { plans as _plans } from "./plans.js";
import type { propertiesAttributes, propertiesCreationAttributes } from "./properties.js";
import { properties as _properties } from "./properties.js";
import type { propertyAppointmentsAttributes, propertyAppointmentsCreationAttributes } from "./propertyAppointments.js";
import { propertyAppointments as _propertyAppointments } from "./propertyAppointments.js";
import type { propertyMediaAttributes, propertyMediaCreationAttributes } from "./propertyMedia.js";
import { propertyMedia as _propertyMedia } from "./propertyMedia.js";
import type { propertyViewsAttributes, propertyViewsCreationAttributes } from "./propertyViews.js";
import { propertyViews as _propertyViews } from "./propertyViews.js";
import type { rolesAttributes, rolesCreationAttributes } from "./roles.js";
import { roles as _roles } from "./roles.js";
import type { userNotificationLogsAttributes, userNotificationLogsCreationAttributes } from "./userNotificationLogs.js";
import { userNotificationLogs as _userNotificationLogs } from "./userNotificationLogs.js";
import type { userNotificationSettingsAttributes, userNotificationSettingsCreationAttributes } from "./userNotificationSettings.js";
import { userNotificationSettings as _userNotificationSettings } from "./userNotificationSettings.js";
import type { userProfilesAttributes, userProfilesCreationAttributes } from "./userProfiles.js";
import { userProfiles as _userProfiles } from "./userProfiles.js";
import type { userQuotasAttributes, userQuotasCreationAttributes } from "./userQuotas.js";
import { userQuotas as _userQuotas } from "./userQuotas.js";
import type { userSavedPropertiesAttributes, userSavedPropertiesCreationAttributes } from "./userSavedProperties.js";
import { userSavedProperties as _userSavedProperties } from "./userSavedProperties.js";
import type { userSubscriptionsAttributes, userSubscriptionsCreationAttributes } from "./userSubscriptions.js";
import { userSubscriptions as _userSubscriptions } from "./userSubscriptions.js";
import type { usersAttributes, usersCreationAttributes } from "./users.js";
import { users as _users } from "./users.js";

export {
  _adminActionLogs as adminActionLogs,
  _plans as plans,
  _properties as properties,
  _propertyAppointments as propertyAppointments,
  _propertyMedia as propertyMedia,
  _propertyViews as propertyViews,
  _roles as roles,
  _userNotificationLogs as userNotificationLogs,
  _userNotificationSettings as userNotificationSettings,
  _userProfiles as userProfiles,
  _userQuotas as userQuotas,
  _users as users,
  _userSavedProperties as userSavedProperties,
  _userSubscriptions as userSubscriptions,
};

export type {
  adminActionLogsAttributes,
  adminActionLogsCreationAttributes,
  plansAttributes,
  plansCreationAttributes,
  propertiesAttributes,
  propertiesCreationAttributes,
  propertyAppointmentsAttributes,
  propertyAppointmentsCreationAttributes,
  propertyMediaAttributes,
  propertyMediaCreationAttributes,
  propertyViewsAttributes,
  propertyViewsCreationAttributes,
  rolesAttributes,
  rolesCreationAttributes,
  userNotificationLogsAttributes,
  userNotificationLogsCreationAttributes,
  userNotificationSettingsAttributes,
  userNotificationSettingsCreationAttributes,
  userProfilesAttributes,
  userProfilesCreationAttributes,
  userQuotasAttributes,
  userQuotasCreationAttributes,
  usersAttributes,
  userSavedPropertiesAttributes,
  userSavedPropertiesCreationAttributes,
  usersCreationAttributes,
  userSubscriptionsAttributes,
  userSubscriptionsCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const adminActionLogs = _adminActionLogs.initModel(sequelize);
  const plans = _plans.initModel(sequelize);
  const properties = _properties.initModel(sequelize);
  const propertyAppointments = _propertyAppointments.initModel(sequelize);
  const propertyMedia = _propertyMedia.initModel(sequelize);
  const propertyViews = _propertyViews.initModel(sequelize);
  const roles = _roles.initModel(sequelize);
  const userNotificationLogs = _userNotificationLogs.initModel(sequelize);
  const userNotificationSettings = _userNotificationSettings.initModel(sequelize);
  const userProfiles = _userProfiles.initModel(sequelize);
  const userQuotas = _userQuotas.initModel(sequelize);
  const userSavedProperties = _userSavedProperties.initModel(sequelize);
  const userSubscriptions = _userSubscriptions.initModel(sequelize);
  const users = _users.initModel(sequelize);

  properties.belongsToMany(users, { as: "userIdUsers", through: userSavedProperties, foreignKey: "property_id", otherKey: "user_id" });
  users.belongsToMany(properties, { as: "propertyIdProperties", through: userSavedProperties, foreignKey: "user_id", otherKey: "property_id" });
  userSubscriptions.belongsTo(plans, { as: "plan", foreignKey: "plan_id" });
  plans.hasMany(userSubscriptions, { as: "userSubscriptions", foreignKey: "plan_id" });
  propertyAppointments.belongsTo(properties, { as: "property", foreignKey: "property_id" });
  properties.hasMany(propertyAppointments, { as: "propertyAppointments", foreignKey: "property_id" });
  propertyMedia.belongsTo(properties, { as: "property", foreignKey: "property_id" });
  properties.hasMany(propertyMedia, { as: "propertyMedia", foreignKey: "property_id" });
  propertyViews.belongsTo(properties, { as: "property", foreignKey: "property_id" });
  properties.hasMany(propertyViews, { as: "propertyViews", foreignKey: "property_id" });
  userSavedProperties.belongsTo(properties, { as: "property", foreignKey: "property_id" });
  properties.hasMany(userSavedProperties, { as: "userSavedProperties", foreignKey: "property_id" });
  users.belongsTo(roles, { as: "role", foreignKey: "role_id" });
  roles.hasMany(users, { as: "users", foreignKey: "role_id" });
  adminActionLogs.belongsTo(users, { as: "actor", foreignKey: "actor_id" });
  users.hasMany(adminActionLogs, { as: "adminActionLogs", foreignKey: "actor_id" });
  properties.belongsTo(users, { as: "createdByUser", foreignKey: "created_by" });
  users.hasMany(properties, { as: "properties", foreignKey: "created_by" });
  properties.belongsTo(users, { as: "deletedByUser", foreignKey: "deleted_by" });
  users.hasMany(properties, { as: "deletedByProperties", foreignKey: "deleted_by" });
  properties.belongsTo(users, { as: "seller", foreignKey: "seller_id" });
  users.hasMany(properties, { as: "sellerProperties", foreignKey: "seller_id" });
  properties.belongsTo(users, { as: "updatedByUser", foreignKey: "updated_by" });
  users.hasMany(properties, { as: "updatedByProperties", foreignKey: "updated_by" });
  propertyAppointments.belongsTo(users, { as: "buyer", foreignKey: "buyer_id" });
  users.hasMany(propertyAppointments, { as: "propertyAppointments", foreignKey: "buyer_id" });
  propertyAppointments.belongsTo(users, { as: "createdByUser", foreignKey: "created_by" });
  users.hasMany(propertyAppointments, { as: "createdByPropertyAppointments", foreignKey: "created_by" });
  propertyAppointments.belongsTo(users, { as: "deletedByUser", foreignKey: "deleted_by" });
  users.hasMany(propertyAppointments, { as: "deletedByPropertyAppointments", foreignKey: "deleted_by" });
  propertyAppointments.belongsTo(users, { as: "followUpAgent", foreignKey: "follow_up_agent_id" });
  users.hasMany(propertyAppointments, { as: "followUpAgentPropertyAppointments", foreignKey: "follow_up_agent_id" });
  propertyAppointments.belongsTo(users, { as: "seller", foreignKey: "seller_id" });
  users.hasMany(propertyAppointments, { as: "sellerPropertyAppointments", foreignKey: "seller_id" });
  propertyAppointments.belongsTo(users, { as: "updatedByUser", foreignKey: "updated_by" });
  users.hasMany(propertyAppointments, { as: "updatedByPropertyAppointments", foreignKey: "updated_by" });
  propertyViews.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(propertyViews, { as: "propertyViews", foreignKey: "user_id" });
  userNotificationLogs.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(userNotificationLogs, { as: "userNotificationLogs", foreignKey: "user_id" });
  userNotificationSettings.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasOne(userNotificationSettings, { as: "userNotificationSetting", foreignKey: "user_id" });
  userProfiles.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasOne(userProfiles, { as: "userProfile", foreignKey: "user_id" });
  userQuotas.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasOne(userQuotas, { as: "userQuotum", foreignKey: "user_id" });
  userSavedProperties.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(userSavedProperties, { as: "userSavedProperties", foreignKey: "user_id" });
  userSubscriptions.belongsTo(users, { as: "user", foreignKey: "user_id" });
  users.hasMany(userSubscriptions, { as: "userSubscriptions", foreignKey: "user_id" });
  users.belongsTo(users, { as: "bannedByUser", foreignKey: "banned_by" });
  users.hasMany(users, { as: "users", foreignKey: "banned_by" });
  users.belongsTo(users, { as: "createdByUser", foreignKey: "created_by" });
  users.hasMany(users, { as: "createdByUsers", foreignKey: "created_by" });
  users.belongsTo(users, { as: "deletedByUser", foreignKey: "deleted_by" });
  users.hasMany(users, { as: "deletedByUsers", foreignKey: "deleted_by" });
  users.belongsTo(users, { as: "updatedByUser", foreignKey: "updated_by" });
  users.hasMany(users, { as: "updatedByUsers", foreignKey: "updated_by" });

  return {
    adminActionLogs: adminActionLogs,
    plans: plans,
    properties: properties,
    propertyAppointments: propertyAppointments,
    propertyMedia: propertyMedia,
    propertyViews: propertyViews,
    roles: roles,
    userNotificationLogs: userNotificationLogs,
    userNotificationSettings: userNotificationSettings,
    userProfiles: userProfiles,
    userQuotas: userQuotas,
    userSavedProperties: userSavedProperties,
    userSubscriptions: userSubscriptions,
    users: users,
  };
}
