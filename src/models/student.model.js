const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Student = sequelize.define(
    "Student",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        admission_no: {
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

        admission_date: {
            type: DataTypes.DATEONLY,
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
        tableName: "students",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Student;