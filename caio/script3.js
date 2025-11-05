let formulario = document.querySelector('.formulario');
let input = document.querySelector('.input-nome');
let nomes = document.querySelector('.nomes');

async function pegarNome(nome) {
    const url = `https://servicodados.ibge.gov.br/api/v2/censos/nomes/${nome}`;
    let response = await fetch(url);
    let data = await response.json();

    try{
    data[0].res.forEach(item => {
        nomes.innerHTML += `<p>${item.periodo}: ${item.frequencia}</p>`
    })
    
    }catch(e){
    
    
    nomes.innerHTML += `<p>Nome não encontrado</p>`
    }
}

  



formulario.addEventListener('submit', (e) => {

    e.preventDefault();
    nomes .innerHTML = '';
    
pegarNome(input.value);
})

 







