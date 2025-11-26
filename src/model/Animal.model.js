import { DataTypes } from "sequelize";
import { database } from "../../database.js";

export const Animal = database.define(
    "Animal",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        nome: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        raca: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        status_saude: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        adotado: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
    },
    {
        tableName: "Animals",
        freezeTableName: true,
    }
);