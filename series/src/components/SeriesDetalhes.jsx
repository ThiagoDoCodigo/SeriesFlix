import { useParams } from "react-router-dom";
import propTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Import, Video } from "lucide-react";
import { Heart } from "lucide-react";
import axios from "axios";
import PageTransition2 from "./PageTransition2";

function SerieDetalhes({ series }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const toggleFavorite = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/series/${id}/favorite`);
    } catch (error) {
      console.error("Erro ao atualizar favorito:", error);
    }
  };

  const serie = series.find((s) => s.id === parseInt(id));

  if (!serie) {
    return <p className="text-white">Série não encontrada.</p>;
  }

  return (
    <PageTransition2>
      <div
        className="p-4 flex flex-col  bg-[#0b0b0b] h-screen overflow-y-auto"
        key={serie.id}
        style={{ overflowY: "scroll" }}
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
        <button
          className=" absolute top-4 left-4 flex justify-around align-center items-center gap-2 bg-[#525252c4] px-1 py-1 rounded-full text-white hover:bg-[#757575c4] active:bg-[#727272c4]"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft />
        </button>
        <div className="flex h-[200px] flex-wrap mt-20">
          <div className="h-full">
            <img
              src={serie.capa}
              alt={serie.nome}
              className="h-full rounded-md"
            />
          </div>
          <div className="ml-4 flex flex-col gap-2 ">
            <div className="flex gap-1">
              <p>Título:</p>
              <p className="font-bold">{serie.nome}</p>
            </div>
            <div className="flex gap-1">
              <p>País:</p>
              <p className="font-bold">{serie.pais}</p>
            </div>
            <div className="flex gap-1">
              <p>Lançamento:</p>
              <p className="font-bold">{serie.lancamento}</p>
            </div>
            <div className="flex gap-1">
              <p>Encerramento:</p>
              <p className="font-bold">{serie.fim}</p>
            </div>
            <div className="flex gap-1">
              <p>Gênero:</p>
              <p className="font-bold">{serie.genero}</p>
            </div>
            <div className="flex gap-1">
              <p>IMB:</p>
              <p className="font-bold">{serie.imb}</p>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-around mt-5 bg-[#525252c4] py-3">
          <div className="w-1/2 flex justify-center align-center">
            Temporadas: {serie.temporadas}{" "}
          </div>
          <div className="w-1/2 flex justify-center align-center">
            Episódios: {serie.episodios}{" "}
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <p className="mt-4">Sinopse:</p>
          <p className="text-[12px]">{serie.sinopse}</p>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <p className="mt-4">Elenco:</p>
          <p className="text-[12px]">
            {serie.elenco.length > 1
              ? serie.elenco.slice(0, -1).join(", ") +
                " e " +
                serie.elenco.slice(-1)
              : serie.elenco[0]}
          </p>
        </div>
      </div>
    </PageTransition2>
  );
}

SerieDetalhes.propTypes = {
  series: propTypes.array.isRequired,
};

export default SerieDetalhes;
