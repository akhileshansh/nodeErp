const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        username: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: true,
            unique: true
        },

        password: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        user_type: {
            type: DataTypes.ENUM(
                "admin",
                "teacher",
                "student",
                "parent",
                "staff"
            ),
            allowNull: false
        },

        reference_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: true
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },

        last_login_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: "users",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = User;