import { Router } from 'express';
const router = Router()
// Importamos o Modelo 'Animal' (certifique-se de que ele existe na pasta models)
import { Animal } from '../model/Animal.model';

// 1. GET: Listar todos os animais
router.get('/', async (req, res) => {
    try {
        // Animal.findAll() substitui "SELECT * FROM animais"
        const listaAnimais = await Animal.findAll();
        res.status(200).json(listaAnimais);
    } catch (error) {
        console.error(error); // Boa prática logar o erro no console do servidor
        res.status(500).json({ error: 'Erro ao buscar animais.' });
    }
});

// 2. POST: Criar um novo animal
router.post('/', async (req, res) => {
    try {
        const { nome, especie, raca, idade, status_saude } = req.body;

        // Animal.create() substitui "INSERT INTO animais..."
        const novoAnimal = await Animal.create({
            nome,
            especie,
            raca,
            idade,
            status_saude
        });

        // Retornamos o objeto criado (que já inclui o ID gerado)
        res.status(201).json(novoAnimal);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao cadastrar animal.' });
    }
});

// 3. DELETE: Remover animal por ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Animal.destroy() substitui "DELETE FROM animais..."
        const linhasDeletadas = await Animal.destroy({
            where: { id: id }
        });

        // Verificamos se algo foi realmente deletado
        if (linhasDeletadas === 0) {
            return res.status(404).json({ message: "Animal não encontrado para deleção." });
        }

        res.status(200).json({ message: "Animal deletado com sucesso!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao deletar animal.' });
    }
});

module.exports = router;