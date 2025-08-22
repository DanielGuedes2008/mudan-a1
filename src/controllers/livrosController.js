import {autorModel, livroModel} from "../models/associations.js"

export const cadastrarLivro = async (req, res) => {
    const {
        titulo,
        isbn,
        descricao,
        ano_publicacao,
        genero,
        quantidade_total,
        quantidade_disponivel,
        autores

    } = req.body;


    if(!titulo){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo titulo não pode ser nulo"
        })
        return
    }

    if(!isbn){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo isbn não pode ser nulo"
        })
        return
    }

    if(!descricao){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo descricao não pode ser nulo"
        })
        return
    }

    if(!ano_publicacao){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo ano_publicacao não pode ser nulo"
        })
        return
    }

    if(!genero){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo genero não pode ser nulo"
        })
        return
    }

    if(!quantidade_total){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo quantidade_total não pode ser nulo"
        })
        return
    }

    if(!quantidade_disponivel){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo quantidade_disponivel não pode ser nulo"
        })
        return
    }

    if(!autores){
        res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo autores não pode ser nulo"
        })
        return
    }
    
    if(!Array.isArray(autores) || autores.lenght === 0 ){
         res.status(400).json({
            erro: 'Campo inválido!',
            mensagem: "Campo autores não pode ser nulo e deve conter pelo menos um autor"
        })
        return
    }


    try {
        //primeira etapa - encontrar os autores na tabela autor pelo array de ids recebidos

        const autoresEncontrados = await autorModel.findAll({
            where: {
                id: autores
            }
        });

        // validar se os autores foram encontrados
        if(autoresEncontrados.length != autores.length){
            res.status(404).json({
                erro: "Id inválido",
                mensagem: "Um ou mais id de autores são inválidos ou não existe"
            })
            return
        } 

        // inserir autores na tabela de livros

        const livro = await livroModel.create({
            titulo,
            isbn,
            descricao,
            ano_publicacao,
            genero,
            quantidade_total,
            quantidade_disponivel
        })
        await livro.addAutores(autores)
        res.status(201).json({mensagem: "Livro cadastrado"})

        // livro com autores
        const livrosComAutor = await livroModel.findByPk(livro.id, {
            attributes: {exclude: ["created_at", "updated_at"]},
            include:{
                model: autorModel,
                attributes: {exclude: [ "created_at", "updated_at"]}
            }
        })
        res.status(200).json(livrosComAutor)
    } catch (error) {
        
    }

};

export const listarTodosLivros = async ( req, res) => {
    const page = parseInt
}