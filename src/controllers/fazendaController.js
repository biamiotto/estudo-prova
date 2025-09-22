import dados from "../models/dados.js";
const { fazenda } = dados;

// Rota GET - Lista todos os itens da fazenda
const getAllItens = (req, res) => {
    res.status(200).json({
        total: fazenda.length,
        fazenda: fazenda
    });
}

// Rota GETBYID - Lista Item pelo ID
const getItemById = (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O ID deve ser um número válido!"
        });
    }

    const Item = fazenda.find(f => f.id === parseInt(id));

    if (!Item) {
        return res.status(404).json({
            success: false,
            message: "Item não encontrado nos registros!"
        });
    }

    res.status(200).json({
        success: true,
        Item: Item
    });
};

// Rota POST - Cria novo Item
const createItem = (req, res) => {
    const { nome, tipo, nivelNecessario, qtdeProduzida, qtdeVezesColhidas } = req.body;

    if (!nome || !tipo || !nivelNecessario === undefined || qtdeProduzida === undefined) {
        return res.status(400).json({
            success: false,
            message: "Nome, tipo, nível necessário e quantidade produzida são obrigatórios!"
        });
    }

    if (nivelNecessario < 5) {
        return res.status(400).json({
            success: false,
            message: "O nível mínimo para encontrar um item é 5!"
        })
    }

    if (tipo === "Animal" && qtdeProduzida <= 0) {
        return res.status(400).json({
            success: false,
            message: "Animais precisam produzir pelo menos 1 unidade!"
        })
    }
    
    const novoId = carros.length + 1;

    const novoItem = {
        id: novoId,
        nome,
        tipo,
        nivelNecessario,
        qtdeProduzida,
        qtdeVezesColhidas: qtdeVezesColhidas || 0
    };

    fazenda.push(novoItem);

    res.status(201).json({
        success: true,
        message: "Item cadastrado com sucesso!",
        Item: novoItem
    });
};

export { getAllItens, getItemById, createItem };