
import { useState, useEffect } from "react";

// Traduz o status
function traduzirStatus(status) {
  const traducoes = {
    Alive: "Vivo",
    Dead: "Morto",
    unknown: "Desconhecido"
  };

  return traducoes[status] || status;
}

// Traduz o gênero
function traduzirGenero(genero) {
  const traducoes = {
    Male: "Masculino",
    Female: "Feminino",
    Genderless: "Sem gênero",
    unknown: "Desconhecido"
  };

  return traducoes[genero] || genero;
}

// Traduz a espécie
function traduzirEspecie(especie) {
  const traducoes = {
    Human: "Humano",
    Alien: "Alienígena",
    Humanoid: "Humanoide",
    Animal: "Animal",
    Robot: "Robô"
  };

  return traducoes[especie] || especie;
}

function Personagens() {

  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  // Trata erros no carregamento das imagens
  function tratarErroImagem(e) {
    e.currentTarget.style.display = "none";

    const mensagem = document.createElement("p");
    mensagem.textContent = "Imagem indisponível";
    mensagem.className = "imagem-indisponivel";

    e.currentTarget.parentElement.appendChild(mensagem);
  }

  // Busca os personagens na API
  useEffect(() => {

    async function buscarPersonagens() {

      setCarregando(true);
      setErro("");

      try {

        const parametros = new URLSearchParams();

        parametros.set("page", pagina);

        if (busca.trim() !== "") {
          parametros.set("name", busca.trim());
        }

        const resposta = await fetch(
          `https://rickandmortyapi.com/api/character/?${parametros.toString()}`
        );

        // Quando nenhum personagem é encontrado
        if (resposta.status === 404) {
          setPersonagens([]);
          setTotalPaginas(1);
          return;
        }

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar os personagens.");
        }

        const dados = await resposta.json();

        setPersonagens(dados.results);
        setTotalPaginas(dados.info.pages);

      } catch (erro) {

        setErro(erro.message);

      } finally {

        setCarregando(false);

      }
    }

    buscarPersonagens();

  }, [pagina, busca]);

  // Reinicia a paginação quando a busca muda
  function pesquisarPersonagem(valor) {
    setBusca(valor);
    setPagina(1);
  }

  return (
    <div>

      <h1>Personagens</h1>

      <input
        type="text"
        placeholder="Pesquisar personagem..."
        value={busca}
        onChange={(e) => pesquisarPersonagem(e.target.value)}
      />

      {carregando && (
        <p>Carregando personagens...</p>
      )}

      {erro && (
        <p>{erro}</p>
      )}

      {!carregando && !erro && (

        <>

          <div className="lista-personagens">

            {personagens.length === 0 ? (

              <p>Nenhum personagem encontrado.</p>

            ) : (

              personagens.map(personagem => (

                <div className="card-personagem" key={personagem.id}>

                  <img
                    src={personagem.image}
                    alt={personagem.name}
                    onError={tratarErroImagem}
                  />

                  <h2>{personagem.name}</h2>

                  <p>
                    Espécie: {traduzirEspecie(personagem.species)}
                  </p>

                  <p>
                    Status: {traduzirStatus(personagem.status)}
                  </p>

                  <p>
                    Gênero: {traduzirGenero(personagem.gender)}
                  </p>

                  <p>
                    Origem: {
                      personagem.origin.name === "unknown"
                        ? "Desconhecida"
                        : personagem.origin.name.replace("Earth", "Terra")
                    }
                  </p>

                  <p>
                    Localização: {
                      personagem.location.name === "unknown"
                        ? "Desconhecida"
                        : personagem.location.name
                            .replace("Earth", "Terra")
                            .replace("Citadel of Ricks", "Cidadela dos Ricks")
                    }
                  </p>

                </div>

              ))

            )}

          </div>

          {personagens.length > 0 && (

            <div className="paginacao">

              <button
                onClick={() => setPagina(pagina - 1)}
                disabled={pagina === 1}
              >
                Anterior
              </button>

              <span>
                Página {pagina} de {totalPaginas}
              </span>

              <button
                onClick={() => setPagina(pagina + 1)}
                disabled={pagina === totalPaginas}
              >
                Próxima
              </button>

            </div>

          )}

        </>

      )}

    </div>
  );
}

export default Personagens;
