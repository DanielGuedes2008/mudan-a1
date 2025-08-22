import autorModel from "./autorModel.js";
import livroModel from "./livroModel.js";

// relacionamento de muitos para muitos
autorModel.belongsToMany(livroModel, {
    through: 'autores_livros', // nome da tabela associativa
    foreignKey: 'autor_id',
    otherKey: 'livro_id'
});
livroModel.belongsToMany(autorModel, {
    through: 'autores_livros',
    foreignKey: 'livro_id',
    otherKey: 'autor_id'
});

export {autorModel, livroModel}