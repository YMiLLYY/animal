import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Adotante = sequelize.define("Adotante", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  contato: {
    type: DataTypes.STRING,
    allowNull: false
  },
  endereco: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

export default Adotante;
