import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import SideBar from "./components/SideBar";
import { useEffect, useState } from "react";
import Home from "./components/Home";
import axios from "axios";
import PropTypes from "prop-types";
import { io } from "socket.io-client";
import Favoritos from "./components/Favoritos";
const socket = io("http://localhost:5000");
import SerieDetalhes from "./components/SeriesDetalhes";
import Perfil from "./components/Perfil";

const Section = ({ series, seriesDestaques }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<Home series={series} seriesDestaques={seriesDestaques} />}
        />
        <Route path="/favoritos" element={<Favoritos series={series} />} />
        <Route path="/series/:id" element={<SerieDetalhes series={series} />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [series, setSeries] = useState([]);
  const [seriesDestaques, setSeriesDestaques] = useState([]);

  useEffect(() => {
    const atualizarSeries = () => {
      axios
        .get("http://localhost:5000/data")
        .then((response) => {
          setSeries(response.data);
          setSeriesDestaques(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    };

    try {
      axios
        .get("http://localhost:5000/data")
        .then((response) => {
          setSeries(response.data);
          setSeriesDestaques(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } catch (error) {
      console.log("Erro ao buscar as séries no backend", error);
    }

    socket.on("updateSeries", atualizarSeries);

    return () => {
      socket.off("updateSeries", atualizarSeries);
    };
  }, []);
  const [searchSeries, setSearchSeries] = useState("");

  const [seriesFiltradas, setSeriesFiltradas] = useState([]);

  useEffect(() => {
    if (!series) return;

    const listaSeries = series;

    if (searchSeries === "") {
      setSeriesFiltradas(listaSeries);
      return;
    } else {
      const seriesFiltradas = listaSeries.filter((serie) => {
        return serie.nome.toLowerCase().includes(searchSeries.toLowerCase());
      });
      setSeriesFiltradas(seriesFiltradas);
    }
  }, [searchSeries, series]);

  return (
    <>
      <Router>
        <SideBar
          setSearchSeries={setSearchSeries}
          searchSeries={searchSeries}
        />
        <main className="main">
          <Section
            searchSeries={searchSeries}
            series={seriesFiltradas}
            seriesDestaques={seriesDestaques}
          />
        </main>
      </Router>
    </>
  );
}

export default App;

Section.propTypes = {
  series: PropTypes.array.isRequired,
  seriesDestaques: PropTypes.array.isRequired,
};
