const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Guardian = sequelize.define(
    "Guardian",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        first_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        last_name: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        relation: {
            type: DataTypes.STRING(50),
            allowNull: true
        },

        mobile: {
            type: DataTypes.STRING(20),
            allowNull: true
        },

        alternate_mobile: {
            type: DataTypes.STRING(20),
            allowNull: true
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: true
        },

        occupation: {
            type: DataTypes.STRING(150),
            allowNull: true
        },

        address: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    },
    {
        tableName: "guardians",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Guardian;