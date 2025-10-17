const tadala = document.getElementById("imagem")

function img1(){
    tadala.src = "imagens/img1.jpg"
    setTimeout("img2()", 3000)
}

function img2 (){
    tadala.src = "imagens/img2.webp"
    setTimeout("img3()", 3000) 
}

function img3 (){
    tadala.src = "imagens/img3.webp"
    setTimeout("img1()", 3000)
}

img1();