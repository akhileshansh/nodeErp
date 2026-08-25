const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Permission = sequelize.define(
    "Permission",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING(150),
            allowNull: false
        },

        slug: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true
        },

        module: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        action: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        description: {
            type: DataTypes.STRING(255),
            allowNull: true
        }
    },
    {
        tableName: "permissions",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Permission;