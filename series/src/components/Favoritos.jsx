import { useEffect, useState } from "react";
import PageTransition from "./PageTransition";
import propTypes from "prop-types";
import { useNavigate } from "react-router-dom";

function Favoritos({ series }) {
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 450);

  // UseEffect para atualizar o estado a cada redimensionamento da janela
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 550);
    };

    window.addEventListener("resize", handleResize);

    // Limpeza do evento
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [generoSelecionado, setGeneroSelecionado] = useState("Todos");

  const filtrarPorGenero = (genero) => {
    setGeneroSelecionado(genero);
  };

  const seriesFiltradas =
    generoSelecionado === "Todos"
      ? series.filter((serie) => serie.favorite === "s")
      : series.filter(
          (serie) =>
            serie.genero === generoSelecionado && serie.favorite === "s"
        );

  return (
    <PageTransition>
      <div className="w-full h-full p-4">
        <div className="tipos-home">
          {["Todos", "Ação", "Comédia", "Drama", "Ficção"].map((genero) => (
            <p
              key={genero}
              onClick={() => filtrarPorGenero(genero)}
              className={`text-[#ffffff] cursor-pointer text-[16px] ${
                generoSelecionado === genero
                  ? "font-bold underline decoration-red-500 underline-offset-4"
                  : ""
              }`}
            >
              {genero}
            </p>
          ))}
        </div>
        <div className="w-full flex flex-wrap gap-4 px-[10px] mt-8 justify-center">
          {seriesFiltradas.length > 0 ? (
            seriesFiltradas.map((serie) => (
              <div
                key={serie.id}
                onClick={() => navigate(`/series/${serie.id}`)}
              >
                <img
                  src={serie.capa}
                  alt={serie.nome}
                  className={`cursor-pointer ${
                    isMobile ? "w-[100px] h-[150px]" : "w-[110px] h-[160px]"
                  } rounded-md hover:scale-110 transition duration-300 ease-in-out`}
                />
              </div>
            ))
          ) : (
            <p className="text-white text-center w-full">
              Nenhuma série encontrada para "{generoSelecionado}".
            </p>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

Favoritos.propTypes = {
  series: propTypes.array.isRequired,
};

export default Favoritos;
