//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let listaDeAmigos = [];
function adicionarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nomeAmigo = inputAmigo.value.trim();

    if (nomeAmigo === '') {
        alert('Por favor, digite um nome antes de adicionar!');
        return;
    }
    if (listaDeAmigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado. Por favor, insira um nome diferente.');
        inputAmigo.value = '';
        return;
    }

    listaDeAmigos.push(nomeAmigo);
    atualizarLista();
    inputAmigo.value = '';
    inputAmigo.focus();
}

function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert('Você precisa de pelo menos 2 amigos para fazer o sorteio!');
        return;
    }
    const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceSorteado];
    
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>O amigo secreto sorteado é: <strong>${amigoSorteado}</strong></li>`;
}

function atualizarLista() {
    const listaExibida = document.getElementById('listaAmigos');
    listaExibida.innerHTML = ''; 

    for (let i = 0; i < listaDeAmigos.length; i++) {
        let itemLista = document.createElement('li');
        itemLista.textContent = listaDeAmigos[i];
        listaExibida.appendChild(itemLista);
    }
}

window.onload = function() {
    atualizarLista();
};