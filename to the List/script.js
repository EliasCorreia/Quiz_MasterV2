function adicionar(){

    let input = document.querySelector("input").value

    let lista = document.createElement("li")
    lista.innerHTML = input + "<span onclick ='deletar(this)'>X</span>"

    document.querySelector("ul").appendChild(lista)

    document.querySelector('input').value = ''

}

function deletar(elias){
   elias.parentElement.remove()


}

