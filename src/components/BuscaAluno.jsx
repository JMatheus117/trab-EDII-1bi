import { useState } from 'react';
import { buscaSequencial, buscaBinaria, selectionSortPorRA } from '../utils/algoritmos';

function BuscaAluno({ alunos }) {
  const [raBusca, setRaBusca] = useState('');
  const [resultado, setResultado] = useState(null);
  const [tipoBusca, setTipoBusca] = useState('');

  function buscarAluno() {
    let aluno = null;
    if (tipoBusca === 'sequencial') {
      aluno = buscaSequencial(alunos, raBusca);
    } else if (tipoBusca === 'binaria') {
      const ordenados = selectionSortPorRA(alunos); // binária exige ordenação
      aluno = buscaBinaria(ordenados, raBusca);
    }
    setResultado(aluno);
  }

  return (
    <div>
      <h2>🔎 Buscar Aluno por RA</h2>
      <input
        type="text"
        placeholder="Digite o RA"
        value={raBusca}
        onChange={e => setRaBusca(e.target.value)}
      />
      <div>
        <label>
          <input
            type="radio"
            name="tipoBusca"
            value="sequencial"
            checked={tipoBusca === 'sequencial'}
            onChange={e => setTipoBusca(e.target.value)}
          />
          Busca Sequencial
        </label>
        <label>
          <input
            type="radio"
            name="tipoBusca"
            value="binaria"
            checked={tipoBusca === 'binaria'}
            onChange={e => setTipoBusca(e.target.value)}
          />
          Busca Binária
        </label>
      </div>
      <button onClick={buscarAluno}>Buscar</button>

      {resultado ? (
        <div style={{ marginTop: '10px' }}>
          <p><strong>Nome:</strong> {resultado.nome}</p>
          <p><strong>RA:</strong> {resultado.ra}</p>
          <p><strong>Idade:</strong> {resultado.idade}</p>
          <p><strong>Sexo:</strong> {resultado.sexo}</p>
          <p><strong>Média:</strong> {resultado.media}</p>
          <p><strong>Resultado:</strong> {resultado.resultado}</p>
        </div>
      ) : raBusca && tipoBusca && (
        <p style={{ marginTop: '10px' }}>Aluno não encontrado.</p>
      )}
    </div>
  );
}

export default BuscaAluno;
