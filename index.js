
const urlBackend = "http://localhost:3000";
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
                        <a href="editar.html?id=${musica.id}" class="editar">Editar</a>
                        <button class="apagar">Apagar</button>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.log(error);
        alert("Não foi possível carregar as músicas.");
    }
}

buscarMusicas();
