// let a = 10
// let b = 2

// console.log(a / b)
// console.log(a * b)
// console.log(a + b)
// console.log(a - b)
// console.log(a**b)
// console.log(a % b)

// console.log(`A raiz quadrada de ${a} é ${Math.sqrt(a)}`)
// console.log(`A raiz quadrada de ${b} é ${Math.sqrt(b)}`) 


// function equacao(){
//     let a = 1
//     let b = -5
//     let c = 6

//     const delta = b** - 4*a*c
    
//     const x1 = -b + Math.sqrt(delta) / 2*a
//     const x2 = -b - Math.sqrt(delta) / 2*a

//     if(delta > 0){
//         console.log(`O resulta do de x1 é ${x1} e x2 é ${x2}`)
//     }
//     if(delta < 0){
//         console.log("Não existe raízes exatas!")
//     }
//     if(delta == 0){
//         const x = -b / 2*a
//         console.log(`Só existe uma raiz que é ${x}`)
//     }

// }


let nome = {     // for in, mais utilizado quando se tem um objecto
    user: "João",
    idade: 10,
    clase: "7ª"
}

for(let lista in nome){
    console.log(nome[lista])
}

let user = ['Lucas', 'Zé', 'José'] // for i, menos usado mais muito eficaz, não sei se serve para fazer o quê

for(let i = 0; i < user.length; i++){
    console.log(user[i])
}

let mini = ['Elias', 'Carlos', 'António'] // for of, usado exclusivamente em  array 

for(key of mini){
    console.log(key)
}