import {Router} from "express"
import Adotante from "../model/Adotante.model";
const router = Router()

// 1. GET: Listar todos
router.get('/', async (req, res) => {
    try {
        // findAll substitui o "SELECT * FROM..."
        const adotantes = await Adotante.findAll();
        res.status(200).json(adotantes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar adotantes.' });
    }
});

// 2. POST: Criar novo
router.post('/', async (req, res) => {
  try {
      const { nome, contato, endereco, email, senha } = req.body;

      const existente = await Adotante.findOne({ where: { email }});
      if (existente) {
          return res.status(400).json({ error: "Email já cadastrado." });
      }

      const novoAdotante = await Adotante.create({
          nome,
          contato,
          endereco,
          email,
          senha
      });

      res.status(201).json({ message: "Usuário criado!", usuario: novoAdotante });

  } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erro ao criar adotante." });
  }
});


// 3. DELETE: Remover por ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // destroy substitui o "DELETE FROM..."
        const linhasDeletadas = await Adotante.destroy({
            where: { id: id } // Cláusula WHERE
        });

        if (linhasDeletadas === 0) {
            return res.status(404).json({ message: "Adotante não encontrado." });
        }

        res.status(200).json({ message: "Adotante deletado!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao deletar adotante.' });
    }
});

module.exports = router;
router.post('/login', async (req, res) => {
  try {
      const { email, senha } = req.body;

      const usuario = await Adotante.findOne({
          where: { email }
      });

      if (!usuario) {
          return res.status(404).json({ error: "Email não encontrado." });
      }

      if (usuario.senha !== senha) {
          return res.status(401).json({ error: "Senha incorreta." });
      }

      res.status(200).json({ message: "Login OK!", usuario });

  } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erro no login." });
  }
});
