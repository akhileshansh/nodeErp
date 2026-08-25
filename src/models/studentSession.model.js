const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const StudentSession = sequelize.define(
    "StudentSession",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        student_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        session_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        class_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        section_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: true
        },

        roll_no: {
            type: DataTypes.STRING(50),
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
                "promoted",
                "left"
            ),
            defaultValue: "active"
        }
    },
    {
        tableName: "student_sessions",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = StudentSession;