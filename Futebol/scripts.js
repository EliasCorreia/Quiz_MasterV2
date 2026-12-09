
let botaoProximo = document.querySelector("#proximo")
let botaoAnterior = document.querySelector("#anterior")
let listaCr = document.querySelectorAll(".cr")

let contador = 0

botaoProximo.onclick = function (){
    listaCr[contador].classList.remove("active")

    if(contador < listaCr.length - 1){
        contador = contador + 1
    }
    else{
        contador = 0
    }

    listaCr[contador].classList.add("active")
}

botaoAnterior.onclick = function(){
    listaCr[contador].classList.remove("active")
    if(contador > 0){
        contador = contador - 1
    }
    else{
        contador = listaCr.length - 1
    }

    listaCr[contador].classList.add("active")
}
    
