const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Section = sequelize.define(
    "Section",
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

        name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: "sections",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Section;