import { Sequelize } from "sequelize"
const db = new Sequelize(process.env.CONEXAO_SUPABASE, {
    dialect: "postgres"
})

export {db}