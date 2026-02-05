import * as Sequelize from "sequelize";
import { DataTypes, Model, Optional } from "sequelize";

export interface rolesAttributes {
  id: number;
  name: string;
  prettyName: string;
  permissions: object;
  description?: string;
  createdAt: Date;
}

export type rolesPk = "id";
export type rolesId = roles[rolesPk];
export type rolesOptionalAttributes = "id" | "description" | "createdAt";
export type rolesCreationAttributes = Optional<rolesAttributes, rolesOptionalAttributes>;

export class roles extends Model<rolesAttributes, rolesCreationAttributes> implements rolesAttributes {
  id!: number;
  name!: string;
  prettyName!: string;
  permissions!: object;
  description?: string;
  createdAt!: Date;
  /*
  // roles hasMany users via role_id
  users!: users[];
  getUsers!: Sequelize.HasManyGetAssociationsMixin<users>;
  setUsers!: Sequelize.HasManySetAssociationsMixin<users, usersId>;
  addUser!: Sequelize.HasManyAddAssociationMixin<users, usersId>;
  addUsers!: Sequelize.HasManyAddAssociationsMixin<users, usersId>;
  createUser!: Sequelize.HasManyCreateAssociationMixin<users>;
  removeUser!: Sequelize.HasManyRemoveAssociationMixin<users, usersId>;
  removeUsers!: Sequelize.HasManyRemoveAssociationsMixin<users, usersId>;
  hasUser!: Sequelize.HasManyHasAssociationMixin<users, usersId>;
  hasUsers!: Sequelize.HasManyHasAssociationsMixin<users, usersId>;
  countUsers!: Sequelize.HasManyCountAssociationsMixin;
*/
  static initModel(sequelize: Sequelize.Sequelize): typeof roles {
    return roles.init(
      {
        id: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
        name: { type: DataTypes.STRING(255), allowNull: false, unique: "roles_name_key" },
        permissions: { type: DataTypes.JSONB, allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        prettyName: { field: "pretty_name", type: DataTypes.STRING(255), allowNull: false },
        createdAt: { field: "created_at", type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.Sequelize.fn("now") },
      },
      {
        sequelize,
        tableName: "roles",
        schema: "public",
        timestamps: false,
        indexes: [
          { name: "roles_name_key", unique: true, fields: [{ name: "name" }] },
          { name: "roles_pkey", unique: true, fields: [{ name: "id" }] },
        ],
      },
    );
  }
}
