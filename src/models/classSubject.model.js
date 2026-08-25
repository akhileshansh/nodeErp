const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ClassSubject = sequelize.define(
    "ClassSubject",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        class_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        subject_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        is_optional: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "class_subjects",
        timestamps: false
    }
);

module.exports = ClassSubject;