import { Search } from "lucide-react";
import PropTypes from "prop-types";
import { useNavigate, useLocation } from "react-router-dom";

function SideBar({ setSearchSeries, searchSeries }) {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveClass = (path) =>
    location.pathname === path
      ? "text-[#ffffff] font-bold underline decoration-red-500 underline-offset-4"
      : "text-[#ffffff]";

  const getActiveDisplay = (path) =>
    location.pathname !== path ? "flex" : "none";

  const getActiveUser = (path) =>
    location.pathname === path ? "flex" : "none";

  return (
    <>
      <nav className="side-bar">
        <div className="titulo-options">
          <p className="text-red-500 font-bold text-[30px]">SeriesFlix</p>
          <div className="options-side">
            <p
              className={`cursor-pointer text-[14px] ${getActiveClass("/")}`}
              onClick={() => {
                navigate("/"), setSearchSeries("");
              }}
            >
              Home
            </p>
            <p
              className={`cursor-pointer text-[14px] ${getActiveClass(
                "/favoritos"
              )}`}
              onClick={() => {
                navigate("/favoritos"), setSearchSeries("");
              }}
            >
              Favoritos
            </p>
            <p
              className={`cursor-pointer text-[14px] ${getActiveClass(
                "/perfil"
              )}`}
              onClick={() => {
                navigate("/perfil"), setSearchSeries("");
              }}
            >
              Perfil
            </p>
          </div>
        </div>
        <div className="div-input">
          <div
            className="input-div"
            style={{
              display: getActiveDisplay("/perfil"),
            }}
          >
            <input
              type="text"
              className="input-search"
              placeholder="Pesquisar séries..."
              value={searchSeries}
              onChange={(e) => setSearchSeries(e.target.value)}
            />
            <Search color="#ffffff" />
          </div>
        </div>
        <div
          className="div-input"
          style={{
            display: getActiveUser("/perfil"),
          }}
        >
          <p className="text-[18px] font-bold text-[#ffffff] m-0">
            Informações do usuário
          </p>
        </div>
      </nav>
    </>
  );
}

SideBar.propTypes = {
  setSearchSeries: PropTypes.func.isRequired,
  searchSeries: PropTypes.string.isRequired,
};

export default SideBar;
