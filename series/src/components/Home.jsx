import { useEffect, useRef, useState } from "react";
import { Heart, Info } from "lucide-react";
import propTypes from "prop-types";
import axios from "axios";
import PageTransition from "./PageTransition";
import { useNavigate } from "react-router-dom";

function Home({ series, seriesDestaques }) {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const destaquesTopo = seriesDestaques;

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 450);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 550);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let index = 0;

    const scrollInterval = setInterval(() => {
      if (index >= series.length) {
        index = 0;
      }
      const scrollAmount = container.clientWidth * index;
      container.scrollTo({ left: scrollAmount, behavior: "smooth" });
      index++;
    }, 5000);

    return () => clearInterval(scrollInterval);
  }, [series]);

  const [generoSelecionado, setGeneroSelecionado] = useState("Todos");

  const filtrarPorGenero = (genero) => {
    setGeneroSelecionado(genero);
  };

  const seriesFiltradas =
    generoSelecionado === "Todos"
      ? series
      : series.filter((serie) => serie.genero === generoSelecionado);

  const toggleFavorite = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/series/${id}/favorite`);
    } catch (error) {
      console.error("Erro ao atualizar favorito:", error);
    }
  };

  return (
    <PageTransition>
      <div className="w-full h-full p-4">
        <div
          ref={containerRef}
          className="flex overflow-x-auto scroll-smooth  rounded-md"
          style={{ scrollBehavior: "smooth", scrollbarWidth: "none" }}
        >
          {destaquesTopo.map((serie) => (
            <div
              className="destaques"
              key={serie.id}
              style={{
                backgroundImage: `linear-gradient(to right, 
                    ${
                      isMobile
                        ? "rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.2)"
                        : "rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0)"
                    }
                    ${isMobile ? "100%" : "70%"}), 
                    url(${serie.fundo})`,
              }}
            >
              <div
                onClick={() => toggleFavorite(serie.id)}
                className="cursor-pointer p-[7px] bg-[#000000b9] absolute top-2 right-2 rounded-full flex align-center justify-center"
              >
                {serie.favorite === "n" ? (
                  <Heart size={25} color="white" />
                ) : (
                  <Heart size={25} color="red" fill="red" strokeWidth={0} />
                )}
              </div>
              <p className="nome-serie">{serie.nome}</p>
              <p className="text-resumo">{serie.resumo}</p>
              <div className="flex gap-3 mt-8">
                <div
                  onClick={() => navigate(`/series/${serie.id}`)}
                  className="cursor-pointer py-2 bg-[#f1f1f1] px-3 rounded-md flex items-center gap-2 hover:bg-[#e0e0e0] active:bg-[#d0d0d0]"
                >
                  <Info size={20} color="black" />
                  <p className="text-[black]">Informações</p>
                </div>
              </div>
            </div>
          ))}
        </div>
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
                    isMobile ? "w-[105px] h-[150px]" : "w-[110px] h-[160px]"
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

Home.propTypes = {
  series: propTypes.array.isRequired,
  seriesDestaques: propTypes.array.isRequired,
};

export default Home;
