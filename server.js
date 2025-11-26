import "dotenv/config";
import express from "express";
import cors from "cors";
import { db } from "./connection.js";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());


try {
  db.sync({alter:true});
  console.log("Conexão feita.");
} catch (err) {
  console.log("Erro: ", err);
}

app.listen(3000, () => console.log("Rodando servidor."));