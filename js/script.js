let gifs= ["https://media1.tenor.com/m/OBbiRLgw-38AAAAd/seal-spinning-around.gif","https://media1.tenor.com/m/wCrZqAL1cWMAAAAd/spinning-fish.gif","https://media1.tenor.com/m/wJoIg9kMUB0AAAAd/duck-spin.gif"]

let indice = 0

let BotonIzq= document.getElementById("BotonIzq")
BotonIzq.addEventListener("click", Retroceder)

let BotonDer = document.getElementById("BotonDer")
BotonDer.addEventListener("click", Avanzar)

let Gif = document.getElementById("gif")
MostrarGif()

function Retroceder(){
    if(indice > 0){
        indice -= 1
    }
    else{
        indice = 2
    }
    MostrarGif()
}

function Avanzar(){
    if(indice < gifs.length - 1){
        indice += 1
    }
    else{
        indice = 0
    }
    MostrarGif()
}

function MostrarGif(){
    Gif.src = gifs[indice];
}