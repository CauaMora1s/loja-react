import {useState} from 'react';

function Produtos({nome, preco, imagem, descricao}) {
    const [produto, setProduto] = useState({
        nome: nome,
        preco: preco,
        imagem: imagem,
        descricao: descricao
    });

    return (
        <div className="produto">
            <img src={produto.imagem} alt={produto.nome} />
            <h2>{produto.nome}</h2>
            <p>{produto.descricao}</p>
            <p>Preço: R${produto.preco}</p>
        </div>
    );
}

export default Produtos;