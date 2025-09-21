import { useState } from 'react';

function CadastroForm({ onCadastrar, totalAlunos }) {
  const LIMITE = 50;

  const [form, setForm] = useState({
    nome: '',
    ra: '',
    idade: '',
    sexo: '',
    media: ''
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const resultado = parseFloat(form.media) >= 6 ? 'Aprovado' : 'Reprovado';
    const novoAluno = { ...form, resultado };
    onCadastrar(novoAluno);
    setForm({ nome: '', ra: '', idade: '', sexo: '', media: '' });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
      <input name="ra" placeholder="Registro do Aluno" value={form.ra} onChange={handleChange} required />
      <input name="idade" type="number" placeholder="Idade" value={form.idade} onChange={handleChange} required />
      <select name="sexo" value={form.sexo} onChange={handleChange} required>
        <option value="">Sexo</option>
        <option value="Masculino">Masculino</option>
        <option value="Feminino">Feminino</option>
        <option value="Outros">Outros</option>
      </select>
      <input name="media" type="number" step="0.1" placeholder="Média" value={form.media} onChange={handleChange} required />
      <button type="submit" disabled={totalAlunos >= LIMITE}>
        {totalAlunos >= LIMITE ? "Limite atingido" : "Cadastrar"}
      </button>
    </form>
  );
}

export default CadastroForm;
