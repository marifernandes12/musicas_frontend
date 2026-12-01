
const urlBackend = "https://musicasbackend-xi.vercel.app";

const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

const titulo = document.getElementById("titulo");
const artista = document.getElementById("artista");
const genero = document.getElementById("genero");
const ano = document.getElementById("ano");
const duracao = document.getElementById("duracao");
const botaoSalvar = document.getElementById("botaoSalvar");

async function buscarMusica() {
    try {
        const resposta = await fetch(`${urlBackend}/musica/${id}`);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar a música.");
        }

        const musica = await resposta.json();

        titulo.value = musica.titulo;
        artista.value = musica.artista;
        genero.value = musica.genero;
        ano.value = musica.ano;
        duracao.value = musica.duracao;

    } catch (erro) {
        console.log(erro);
        alert(erro.message);
    }
}

async function salvarAlteracoes() {
    const musicaAtualizada = {
        titulo: titulo.value,
        artista: artista.value,
        genero: genero.value,
        ano: Number(ano.value),
        duracao: Number(duracao.value)
    };

    try {
        const resposta = await fetch(`${urlBackend}/editar/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musicaAtualizada)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.erro || "Não foi possível atualizar a música."
            );
        }

        alert(resultado.mensagem);
        window.location.href = "index.html";

    } catch (erro) {
        console.log(erro);
        alert(erro.message);
    }
}

botaoSalvar.addEventListener("click", salvarAlteracoes);

buscarMusica();
