// Bubble Sort por nome (crescente)
export function bubbleSortPorNome(alunos) {
    const vetor = [...alunos];
    let trocou;

    do {
        trocou = false;

        for (let i = 0; i < vetor.length - 1; i++) {
            if (vetor[i].nome > vetor[i + 1].nome) {
                [vetor[i], vetor[i + 1]] = [vetor[i + 1], vetor[i]];
                trocou = true;
            }
        }

    } while (trocou);

    return vetor;
}

// Selection Sort por RA (decrescente)
export function selectionSortPorRA(alunos) {
    const vetor = [...alunos];
    let pass = 0, comps = 0, trocas = 0;

    // Loop até a penúltima posição
    for (let posSel = 0; posSel < vetor.length - 1; posSel++) {
        pass++;

        let posMaior = posSel + 1;

        // Procura o maior RA no restante do vetor
        for (let i = posMaior + 1; i < vetor.length; i++) {
            if (vetor[posMaior].ra < vetor[i].ra) posMaior = i;
            comps++;
        }

        // Se o valor em posMaior for maior que o valor em posSel, troca
        comps++;
        if (vetor[posSel].ra < vetor[posMaior].ra) {
            [vetor[posSel], vetor[posMaior]] = [vetor[posMaior], vetor[posSel]];
            trocas++;
        }
    }

    console.log(`Passagens: ${pass}, Comparações: ${comps}, Trocas: ${trocas}`);
    return vetor;
}

// Merge Sort por nome dos aprovados (crescente)
let comps = 0, divisoes = 0, juncoes = 0;

export function mergeSortPorNomeAprovados(alunos) {
    // Filtra apenas os aprovados
    const aprovados = alunos.filter(a => parseFloat(a.media) >= 6);

    // Zera os contadores antes de cada execução
    comps = 0;
    divisoes = 0;
    juncoes = 0;

    const resultado = mergeSort(aprovados);

    return resultado;
}

function mergeSort(vetor) {
    // Vetor com menos de 2 elementos não precisa ser dividido
    if (vetor.length < 2) return vetor;

    const meio = Math.floor(vetor.length / 2);
    let vetEsq = vetor.slice(0, meio);
    let vetDir = vetor.slice(meio);

    divisoes++;

    // Recursão
    vetEsq = mergeSort(vetEsq);
    vetDir = mergeSort(vetDir);

    // Mesclagem ordenada
    let posEsq = 0, posDir = 0, vetRes = [];

    while (posEsq < vetEsq.length && posDir < vetDir.length) {
        comps++;
        if (vetEsq[posEsq].nome < vetDir[posDir].nome) {
            vetRes.push(vetEsq[posEsq]);
            posEsq++;
        } else {
            vetRes.push(vetDir[posDir]);
            posDir++;
        }
    }

    // Determina sobra
    let sobra;
    if (posEsq < posDir) {
        sobra = vetEsq.slice(posEsq);
    } else {
        sobra = vetDir.slice(posDir);
    }

    juncoes++;

    return [...vetRes, ...sobra];
}


export function mergeSortPorRA(alunos) {
  comps = 0;
  divisoes = 0;
  juncoes = 0;

  const resultado = mergeSortRA([...alunos]);

  console.log(`Comparações: ${comps}, Divisões: ${divisoes}, Junções: ${juncoes}`);
  return resultado;
}

function mergeSortRA(vetor) {
  if (vetor.length < 2) return vetor;

  const meio = Math.floor(vetor.length / 2);
  let vetEsq = vetor.slice(0, meio);
  let vetDir = vetor.slice(meio);

  divisoes++;

  vetEsq = mergeSortRA(vetEsq);
  vetDir = mergeSortRA(vetDir);

  let posEsq = 0, posDir = 0, vetRes = [];

  while (posEsq < vetEsq.length && posDir < vetDir.length) {
    comps++;
    if (vetEsq[posEsq].ra < vetDir[posDir].ra) {
      vetRes.push(vetEsq[posEsq]);
      posEsq++;
    } else {
      vetRes.push(vetDir[posDir]);
      posDir++;
    }
  }

  let sobra;
  if (posEsq < posDir) {
    sobra = vetEsq.slice(posEsq);
  } else {
    sobra = vetDir.slice(posDir);
  }

  juncoes++;

  return [...vetRes, ...sobra];
}
// Busca sequencial por RA
export function buscaSequencial(alunos, ra) {
  // Percorre o vetor de alunos
  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].ra === ra) {
      return alunos[i]; // Retorna o índice do aluno encontrado
    }
  }
  return null; // Não encontrado
}

// Busca binária (requer array ordenado por RA)
export function buscaBinaria(alunosOrdenados, ra) {
  alunosOrdenados = mergeSortPorRA(alunosOrdenados)
  
  comps = 0;
  let ini = 0;
  let fim = alunosOrdenados.length - 1;

  while (fim >= ini) {
    comps++;

    const meio = Math.floor((ini + fim) / 2);

    // Encontrou o RA
    if (ra === alunosOrdenados[meio].ra) {
      comps++;
      return alunosOrdenados[meio]; // retorna o índice
    }

    // RA buscado é maior → descarta metade esquerda
    else if (ra > alunosOrdenados[meio].ra) {
      comps += 2;
      ini = meio + 1;
    }

    // RA buscado é menor → descarta metade direita
    else {
      comps += 2;
      fim = meio - 1;
    }
  }

  // Não encontrado
  return null;
}
