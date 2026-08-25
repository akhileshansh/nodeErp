const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Teacher = sequelize.define(
    "Teacher",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        employee_no: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },

        first_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        middle_name: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        last_name: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        gender: {
            type: DataTypes.ENUM(
                "male",
                "female",
                "other"
            ),
            allowNull: true
        },

        date_of_birth: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },

        mobile: {
            type: DataTypes.STRING(20),
            allowNull: true
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: true
        },

        address: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        joining_date: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },

        designation: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        status: {
            type: DataTypes.ENUM(
                "active",
                "inactive",
                "left"
            ),
            defaultValue: "active"
        }
    },
    {
        tableName: "teachers",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Teacher;