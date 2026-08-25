const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Class = sequelize.define(
    "Class",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        numeric_name: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        description: {
            type: DataTypes.STRING(255),
            allowNull: true
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "classes",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Class;