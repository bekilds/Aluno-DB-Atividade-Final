import alunoModel from '../models/AlunoModel.js';

export const criar = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'Corpo da requisição vazio. Envie os dados!' });
        }

        const { nome, turma, materia, foto } = req.body;

        if (!nome) {
            return res.status(400).json({ error: 'O campo "nome" é obrigatório!' });
        }
        if (!turma) {
            return res.status(400).json({ error: 'O campo "turma" é obrigatório!' });
        }
        if (!materia) {
            return res.status(400).json({ error: 'O campo "materia" é obrigatório!' });
        }

        const aluno = new alunoModel({ nome, turma, materia, foto });
        const data = await aluno.criar();

        return res.status(201).json({ message: 'Aluno cadastrado com sucesso!', data });
    } catch (error) {
        console.error('Erro ao criar:', error);
        return res.status(500).json({ error: 'Erro interno ao salvar o registro.' });
    }
};

export const buscarTodos = async (req, res) => {
    try {
        const registros = await alunoModel.buscarTodos(req.query);

        if (!registros || registros.length === 0) {
            return res.status(404).json({ message: 'Nenhum registro encontrado.' });
        }

        return res.status(200).json(registros);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        return res.status(500).json({ error: 'Erro ao buscar registros.' });
    }
};

export const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const aluno = await alunoModel.buscarPorId(parseInt(id));

        if (!aluno) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }

        return res.status(200).json({ data: aluno });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        return res.status(500).json({ error: 'Erro ao buscar registro.' });
    }
};

export const atualizar = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        if (!req.body) {
            return res.status(400).json({ error: 'Corpo da requisição vazio. Envie os dados!' });
        }

        const aluno = await alunoModel.buscarPorId(parseInt(id));

        if (!aluno) {
            return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        }

        if (req.body.nome !== undefined) aluno.nome = req.body.nome;
        if (req.body.materia !== undefined) aluno.materia = req.body.materia;
        if (req.body.turma !== undefined) aluno.turma = req.body.turma;

        const data = await aluno.atualizar();

        return res.status(200).json({ message: `O aluno "${data.nome}" foi atualizado com sucesso!`, data });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        return res.status(500).json({ error: 'Erro ao atualizar registro.' });
    }
};

export const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        const aluno = await alunoModel.buscarPorId(parseInt(id));

        if (!aluno) {
            return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        }

        await aluno.deletar();

        return res.status(200).json({ message: `O aluno "${aluno.nome}" foi deletado com sucesso!`, deletado: aluno });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        return res.status(500).json({ error: 'Erro ao deletar registro.' });
    }
};

export const atualizarFoto = async (req, res) => {
    try {
        const { id } = req.params;
        const { foto } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }
        if (!foto) {
            return res.status(400).json({ error: 'O campo "foto" é obrigatório. Envie uma URL válida.' });
        }

        const aluno = await alunoModel.buscarPorId(parseInt(id));

        if (!aluno) {
            return res.status(404).json({ error: 'Aluno não encontrado.' });
        }

        aluno.foto = foto;
        const data = await aluno.atualizar();

        return res.status(200).json({ message: 'Foto atualizada com sucesso!', data });
    } catch (error) {
        console.error('Erro ao atualizar foto:', error);
        return res.status(500).json({ error: 'Erro ao atualizar foto.' });
    }
};
