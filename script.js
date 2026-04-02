// Sortear a palavra
const palavras = ["JOGO", "FORCA", "VIDEOGAME", "COMPUTADOR", "PALAVRAS", "GOOGLE", "LIVROS", "GITHUB", "JAVASCRIPT", "ANIMAL", "COMIDA"];
let inp_tentativa = document.querySelector("input#inp_tentativa");
inp_tentativa.focus();
let aviso = document.querySelector("p#aviso");

let indiceSorteado = Math.floor(Math.random() * palavras.length);
let palavraSorteada = [];

palavras.map(() => {
    palavraSorteada = [...palavras[indiceSorteado]];
})

// Contar a quantidade de letras
let qtd_letras = document.querySelector("p#qtd_letras");
let idLetra = [];
for (let c = 0; c < palavraSorteada.length; c++) {
    idLetra.push("_");
}
qtd_letras.innerHTML = idLetra.join(' ');

// Verificar tentativa
let forca = document.querySelector("img#forca");
const btn_ok = document.querySelector("button#btn_ok");
const btn_reiniciar = document.querySelector("button#btn_reiniciar");
let c = 1;
let erro = true;

btn_ok.addEventListener("click", () => {
    inp_tentativa.value = inp_tentativa.value.toUpperCase();
    if (inp_tentativa.value == palavraSorteada.join('')) {
        qtd_letras.innerHTML = palavraSorteada.join('');
        btn_ok.style.display = "none";
        inp_tentativa.style.display = "none";
        aviso.innerHTML = "Parabéns, você venceu!";
        btn_reiniciar.style.display = "block";
    } else if (c > 6) {
        qtd_letras.innerHTML = palavraSorteada.join('');
        btn_ok.style.display = "none";
        inp_tentativa.style.display = "none";
        aviso.innerHTML = "Dessa vez, você perdeu.";
        btn_reiniciar.style.display = "block";
    } else if (inp_tentativa.value != "") {
        palavraSorteada.map((el, i) => {
            if (inp_tentativa.value == el) {
                idLetra[i] = el;
                qtd_letras.innerHTML = idLetra.join(' ');
                erro = false;
            }
        })
        if (qtd_letras.innerHTML == palavraSorteada.join(' ')) {
            qtd_letras.innerHTML = palavraSorteada.join('');
            btn_ok.style.display = "none";
            inp_tentativa.style.display = "none";
            aviso.innerHTML = "Parabéns, você venceu!";
            btn_reiniciar.style.display = "block";
        }
        if (erro && c <= 6) {
            forca.src = `forca/${c}.png`;
            c++;
        }
        erro = true;
    }
    inp_tentativa.value = "";
    inp_tentativa.focus();
})

btn_reiniciar.addEventListener("click", () => {
    window.location.reload()
})
