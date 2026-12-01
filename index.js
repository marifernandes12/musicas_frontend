
const urlBackend = "https://musicasbackend-xi.vercel.app";
const listaMusicas = document.getElementById("listaMusicas");

async function buscarMusicas() {
    try {
        const resposta = await fetch(urlBackend);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar músicas");
        }

        const musicas = await resposta.json();

        listaMusicas.innerHTML = "";

        musicas.forEach((musica) => {
            listaMusicas.innerHTML += `
                <div class="musica">
                    <h2>${musica.titulo}</h2>

                    <p class="artista">${musica.artista}</p>

                    <p class="detalhes">
                        Gênero: ${musica.genero} |
                        Ano: ${musica.ano} |
                        Duração: ${musica.duracao}
                    </p>

                    <div class="acoes">
                        <a href="editar.html?id=${musica.id}" class="editar">
                            Editar
                        </a>

                        <button class="apagar" onclick="apagarMusica(${musica.id})">
                            Apagar
                        </button>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.log(error);
        alert("Não foi possível carregar as músicas.");
    }
}

// APAGAR MÚSICA
async function apagarMusica(id) {
    const confirmou = confirm("Tem certeza que quer apagar essa música?");

    if (!confirmou) {
        return;
    }

    try {
        const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
            method: "DELETE"
        });

        const respostaTransformada = await resposta.json();

        alert(respostaTransformada.mensagem || respostaTransformada.erro);

        if (resposta.ok) {
            window.location.reload();
        }

    } catch (error) {
        console.log(error);
        alert("Não foi possível apagar a música.");
    }
}

buscarMusicas();
