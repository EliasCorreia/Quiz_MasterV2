const person = document.querySelector('.person');
const pipe = document.querySelector('.pipe');

const pulo = () =>{
    person.classList.add('pulo');

    setTimeout(() =>{
        person.classList.remove('pulo')
    }, 500);
}

const loop = setInterval(() => {
    
    const pipePosition = pipe.offsetLeft;
    const personPosition = +window.getComputedStyle(person).bottom.replace('px', ' ');


    if(pipePosition <= 65 && pipePosition > 0  && personPosition < 60){

        pipe.style.animation = 'none';    
        pipe.style.left = `${pipePosition}px`;

        
        person.style.animation = 'none';    
        person.style.left = `${person}px`;

        clearInterval(loop)
    }

}, 10)

document.addEventListener('keydown', pulo);  

