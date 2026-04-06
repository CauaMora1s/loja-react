import {useState, useEffect, use} from "react"
import './App.css'
import Produtos from './components/Produtos'

function App() {
  const [produtos, setProdutos] = useState([]);

  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const loadProdutos = async () => {
      setProdutos([...produtos, {
        nome: 'sapato',
        preco: 29.99,
        imagem: 'https://placehold.co/600x400?text=sapato',
        descricao: 'Descrição do Produto 1'
      },
      {
        nome: 'jeans',
        preco: 49.99,
        imagem: 'https://placehold.co/600x400?text=jeans',
        descricao: 'Descrição do Produto 2'
      },
      {
        nome: 'blusa',
        preco: 19.99,
        imagem: 'https://placehold.co/600x400?text=blusa',
        descricao: 'Descrição do Produto 3'
      }]);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setCarregando(false);
    };
    loadProdutos();
  }, []);

  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    imagem: '',
    descricao: ''
  });

  const adicionarProduto = () => {
    const produto = {
      nome: novoProduto.nome,
      preco: novoProduto.preco,
      imagem: `https://placehold.co/600x400?text=${novoProduto.nome}`,
      descricao: novoProduto.descricao
    };
    setProdutos([...produtos, produto]);
  };

  const handleAdicionarProduto = (e) => {
    e.preventDefault();
    if (!novoProduto.nome.trim()) return;
    adicionarProduto();
    setNovoProduto({
      nome: '',
      preco: '',
      imagem: '',
      descricao: ''
    });
  }

  return (
    <div className="App">
      <h1>Loja de Produtos</h1>
      <form onSubmit={handleAdicionarProduto}>
        <button type="submit">Adicionar Produto</button>
        <input 
          type="text" 
          placeholder="nome do produto"
          value={novoProduto.nome}
          onChange={(e) => setNovoProduto({...novoProduto, nome: e.target.value})}
        />

        <input 
          type="number"
          placeholder="preco do produto"
          value={novoProduto.preco}
          onChange={(e) => setNovoProduto({...novoProduto, preco: e.target.value})}
        />

        <textarea 
          placeholder="descrição do produto"
          value={novoProduto.descricao}
          onChange={(e) => setNovoProduto({...novoProduto, descricao: e.target.value})}
        />
      </form>
      <div className="produtos-container">
        {carregando ? (
          <Produtos
            nome="Carregando..."
            preco=""
            imagem="https://placehold.co/600x400?text=Carregando..."
            descricao=""
          />
        ) : (
          produtos.map((produto, index) => (
            <Produtos
              key={index}
              nome={produto.nome}
              preco={produto.preco}
              imagem={produto.imagem}
              descricao={produto.descricao}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App
