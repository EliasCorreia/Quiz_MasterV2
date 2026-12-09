// function olaMundo(){

//     const nome = "Elias"
//     const idade = 16
//     const sexo = "masculino"
//     const curso = "informática"
//     const sala = 5
    
//     if(nome === "Elias" && idade === 16 && sexo === "masculino" && curso === "informática" && sala === 5 ){
//         console.log(`Olá meu nome é ${nome}, tenho ${idade} de idade, sou do sexo ${sexo}, estou a fazer o curso de ${curso} na sala ${sala}`)
//     }
//     else{
//         console.log("Você não é o estudante que preciso")
//     }
// }

// olaMundo()




const identidade = document.getElementById("identidade") [
  { nome: "Ana", idade: 25, morada: "Benfica" },
  { nome: "João", idade: 22, morada: "Talatona" },
  { nome: "Carla", idade: 19, morada: "Kilamba" },
  { nome: "Mateus", idade: 20, morada: "Maianga" },
  { nome: "Beatriz", idade: 17, morada: "Viana" }
];

const ango = identidade.reverse(); // o reverse, inverte a ordem do array 
console.log(ango);

const id = 20
const ngola = identidade.find((user) => user.idade > 20); // devolve o primeiro item que cumpre a condição
console.log(ngola);

const dente = identidade.findIndex((user) => user.idade > 0 && user.idade < 25); // devolve a posição do primeiro item  que cumpre a condição
console.log(dente);

identidade[dente].idade += 1;
console.log(identidade);


const number = [1, 2, 3, 4, 5, 6]; // o includes procura um item no array

const pro = number.includes(1);
console.log(number.includes(8));

const nomes = identidade.map((user) => (user.nome)); // cria um novo array transformando cada item 
console.log(nomes);
console.log(identidade[0].nome);

const filtro = identidade.filter((user) => user.morada) // ctia um novo array só com os itens que passam no teste
console.log(filtro)

const total = identidade.reduce((idade, user) => (idade += user.idade),0) // junta tudo num único valor
console.log(total)

const showUser = (user) => { // Percorre cada item de um array
    user.forEach((user) => {
        console.log(`Olá ${user.nome}`)
    })
};

showUser(identidade);

const array = identidade.some((user) => user.morada) // identifica se uma condição é verdadeira
console.log(array)

const agora = identidade.every((user) => { //só se todos os itens cumprem a  condição
    return user.idade > 19;
});
console.log(agora)
