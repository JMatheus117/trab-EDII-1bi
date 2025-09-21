import { useState } from 'react';
import {
  bubbleSortPorNome,
  selectionSortPorRA,
  mergeSortPorNomeAprovados
} from '../utils/algoritmos';
import BuscaAluno from './BuscaAluno';

function Relatorio({ alunos }) {
  const [opcao, setOpcao] = useState('nome');

  function renderTabela(lista) {
    return (
      <table border="1" cellPadding="8" style={{ margin: '20px auto', borderCollapse: 'collapse', width: '100%' }}>
        <thead style={{ backgroundColor: '#3498db', color: 'white' }}>
          <tr>
            <th>Nome</th>
            <th>RA</th>
            <th>Idade</th>
            <th>Sexo</th>
            <th>Média</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((a, i) => (
            <tr key={i}>
              <td>{a.nome}</td>
              <td>{a.ra}</td>
              <td>{a.idade}</td>
              <td>{a.sexo}</td>
              <td>{a.media}</td>
              <td className={a.resultado === "Aprovado" ? "aprovado" : "reprovado"}>
                {a.resultado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  let conteudo;
  if (opcao === 'nome') conteudo = renderTabela(bubbleSortPorNome(alunos));
  if (opcao === 'ra') conteudo = renderTabela(selectionSortPorRA(alunos));
  if (opcao === 'aprovados') conteudo = renderTabela(mergeSortPorNomeAprovados(alunos));
  if (opcao === 'busca') conteudo = <BuscaAluno alunos={alunos} />;

  return (
    <div>
      <h2>📊 Relatórios e Busca</h2>

      {/* Menu de opções */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setOpcao('nome')}>Ordem crescente por Nome</button>
        <button onClick={() => setOpcao('ra')}>Ordem decrescente por RA</button>
        <button onClick={() => setOpcao('aprovados')}>Aprovados por Nome</button>
        <button onClick={() => setOpcao('busca')}>Buscar Aluno por RA</button>
      </div>

      {/* Conteúdo dinâmico */}
      {conteudo}
    </div>
  );
}

export default Relatorio;

