const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const StudentGuardian = sequelize.define(
    "StudentGuardian",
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

        guardian_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        is_primary: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    },
    {
        tableName: "student_guardians",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: false
    }
);

module.exports = StudentGuardian;