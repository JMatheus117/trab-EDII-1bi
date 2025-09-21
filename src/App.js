import { useState } from 'react';
import CadastroForm from './components/CadastroForm';
import Relatorio from './components/Relatorio';
import BuscaAluno from './components/BuscaAluno';
import './style.css';
import Header from './components/Header';


function App() {
  const [alunos, setAlunos] = useState([]);

  function adicionarAluno(novoAluno) {
    if (alunos.length >= 100) {
      alert("Limite máximo de alunos atingido!");
      return;
    }
    setAlunos(prev => [...prev, novoAluno]);
  }
  function gerarAlunosFake(qtd = 100) {
    const nomes = ["Ana", "Bruno", "Carla", "Diego", "Eduarda", "Felipe", "Gabriela", "Henrique", "Isabela", "João", "Larissa", "Marcos", "Natália", "Otávio", "Paula", "Rafael", "Sofia", "Thiago", "Vanessa", "William"];
    const sobrenomes = ["Silva", "Souza", "Oliveira", "Pereira", "Costa", "Rodrigues", "Almeida", "Nascimento", "Lima", "Araújo", "Fernandes", "Carvalho", "Gomes", "Martins", "Rocha", "Barbosa", "Dias", "Teixeira", "Melo", "Castro"];

    const novos = [];
    for (let i = 0; i < qtd; i++) {
      const nome = `${nomes[Math.floor(Math.random() * nomes.length)]} ${sobrenomes[Math.floor(Math.random() * sobrenomes.length)]}`;
      const ra = (1000 + i).toString();
      const idade = Math.floor(Math.random() * 10) + 18;
      const sexo = Math.random() > 0.5 ? 'M' : 'F';
      const media = (Math.random() * 10).toFixed(1);
      const resultado = parseFloat(media) >= 6 ? 'Aprovado' : 'Reprovado';
      novos.push({ nome, ra, idade, sexo, media, resultado });
    }
    setAlunos(prev => [...prev, ...novos].slice(0, 100)); // respeita limite de 100
  }

  function exportarCSV() {
    if (alunos.length === 0) {
      alert("Nenhum aluno cadastrado para exportar.");
      return;
    }

    const header = ["Nome", "RA", "Idade", "Sexo", "Média", "Resultado"];
    const linhas = alunos.map(a => [a.nome, a.ra, a.idade, a.sexo, a.media, a.resultado]);

    const csvContent = [header, ...linhas]
      .map(e => e.join(";")) // separador ;
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "alunos.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function limparDados() {
    if (window.confirm("Tem certeza que deseja limpar todos os alunos?")) {
      setAlunos([]);
    }
  }

  return (
    <>
      <Header />
      <div className="container" style={{ padding: '20px', textAlign: 'center' }}>
        {/* Formulário de cadastro */}
        <section id="cadastro">
          <CadastroForm onCadastrar={adicionarAluno} totalAlunos={alunos.length} />
          <p>Total de alunos cadastrados: {alunos.length}</p>
        </section>
        <div style={{ margin: "20px 0" }}>
          <button onClick={exportarCSV} style={{ marginRight: "10px" }}>
            📥 Exportar CSV
          </button>
          <button onClick={limparDados} style={{ backgroundColor: "red" }}>
            🗑️ Limpar Dados
          </button>
        </div>
        {/* Relatórios */}
        <section id="relatorios">
          <Relatorio alunos={alunos} />
        </section>
        <button onClick={() => gerarAlunosFake()} style={{ marginBottom: '20px' }}>
          🔁 Inserir 100 alunos de teste
        </button>
        {/* Busca */}
        <section id="busca">
          {/* O Relatorio já chama BuscaAluno quando selecionado, 
            mas se quiser pode deixar aqui também */}
        </section>
      </div>
    </>
  )
}

export default App;


