import { useState, useEffect } from "react";

function Episodios() {

  const [episodios, setEpisodios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  useEffect(() => {

    async function buscarEpisodios() {

      setCarregando(true);
      setErro("");

      try {

        const parametros = new URLSearchParams();

        parametros.set("page", pagina);

        if (busca.trim() !== "") {

          const codigo = busca.trim().match(/^S\d+E\d+$/i);

          if (codigo) {
            parametros.set("episode", busca.trim().toUpperCase());
          } else {
            parametros.set("name", busca.trim());
          }

        }

        const resposta = await fetch(
          `https://rickandmortyapi.com/api/episode/?${parametros.toString()}`
        );

        if (resposta.status === 404) {
          setEpisodios([]);
          setTotalPaginas(1);
          return;
        }

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar os episódios.");
        }

        const dados = await resposta.json();

        setEpisodios(dados.results);
        setTotalPaginas(dados.info.pages);

      } catch (erro) {

        setErro(erro.message);

      } finally {

        setCarregando(false);

      }

    }

    buscarEpisodios();

  }, [pagina, busca]);

  function pesquisarEpisodio(valor) {
    setBusca(valor);
    setPagina(1);
  }

  return (

    <div>

      <h1>Episódios</h1>

      <input
        type="text"
        placeholder="Pesquisar por nome ou código (S01E01)..."
        value={busca}
        onChange={(e) => pesquisarEpisodio(e.target.value)}
      />

      {carregando && (
        <p>Carregando episódios...</p>
      )}

      {erro && (
        <p>{erro}</p>
      )}

      {!carregando && !erro && (

        <>

          <div className="lista-episodios">

            {episodios.length === 0 ? (

              <p>Nenhum episódio encontrado.</p>

            ) : (

              episodios.map(episodio => {

                const codigo = episodio.episode.match(/S(\d+)E(\d+)/);

                return (

                  <div className="card-episodio" key={episodio.id}>

                    <h2>{episodio.name}</h2>

                    <p>
                      Código: {episodio.episode}
                    </p>

                    {codigo && (
                      <p>
                        Temporada: {Number(codigo[1])}
                      </p>
                    )}

                    {codigo && (
                      <p>
                        Número do episódio: {Number(codigo[2])}
                      </p>
                    )}

                    <p>
                      Exibição: {new Date(episodio.air_date).toLocaleDateString("pt-BR")}
                    </p>

                  </div>

                );

              })

            )}

          </div>

          {episodios.length > 0 && (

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

export default Episodios;