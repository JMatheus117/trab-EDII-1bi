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
