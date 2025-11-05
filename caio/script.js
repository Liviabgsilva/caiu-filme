//let frutas = ["banana", "maça", "laranja", "uva", "abacaxi"];

//let pessoa = {
  //  Name:"João",
   // idade:30,
  //  cidade:"São Paulo",

//};

//for(let i = 0; i < 10; i++) {
   // console.log(frutas[i]);
//}

//for(let i = 0; i < frutas.length; i++) {
   // console.log(frutas[i]);
//}


//for(let i in frutas) {
  //  console.log([i]);
//}

//for(let i of frutas) {
    //console.log(i);
//}

//frutas.forEach((fruta ) => {
   // console.log(fruta);
  
//});

//frutas.forEach((i ) => {
   // console.log(i);
  
//});

//let lista= ["ana", "bruno", "carlos", "diana"];

//lista.forEach((lista ) => {
  //  console.log(lista);
  
//});

//let numeros = [2, 4, 6, 8];
//  let contador = 0
// numeros.forEach((numero ) => {
//    contador+=numero;
//     console.log(contador);
  
//  });

// let palavras = ["casa", "carro", "rua",];

// palavras.forEach((palavra) => {
//     console.log.push(palavra.toUpperCase());
// });                     


// let numeros2 = [1,2 , 3,4 ,5, 6 ];
//  let numerosPares = [];
//  numeros2.forEach((num) => {
//     if (num % 2 === 0){
// numerosPares.push(num)
//     };
// });
//  console.log("numerospares", numerosPares);

//navegação entre objetos  ocorre pela chave{}
//navegação entre lista ocorre pelo indice []

let series = {
   'resultados':[
      {
      'nome':'the witcher',
      'ano': 2019,
   'diretor':['Lena Headey', 'Henry Cavill'],
   },

   {
   'nome':'stranger things',
   'ano': 2016,
   'diretor':["the duffer brothers",]
   },
   ]
   }

   
   console.log(series.resultados[0].diretor[1]);
   console.log(series.resultados[1].nome);

