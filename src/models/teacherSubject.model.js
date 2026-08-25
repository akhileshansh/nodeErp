const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TeacherSubject = sequelize.define(
    "TeacherSubject",
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true
        },

        teacher_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        subject_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        class_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: true
        },

        section_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: true
        },

        session_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "teacher_subjects",
        timestamps: false
    }
);

module.exports = TeacherSubject;