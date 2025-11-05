async function  pegarNomes(nome){ //armazenamento
 const url = `https://servicodados.ibge.gov.br/api/v2/censos/nomes/${nome}`;

let response = await fetch(url);
let data = await response.json();
console.log('Foram encontrados os seguintes registros:');
if (data && data[0] && data[0].res) {
  data[0].res.forEach(item => {
    console.log(`Ano: ${item.periodo}, Registros: ${item.frequencia}`);
  });
} else {
  console.log('Nenhum dado encontrado.'); 
}
}

pegarNomes('Lívia');
