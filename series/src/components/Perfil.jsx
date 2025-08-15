import { Cake, Dna, MailCheck, User } from "lucide-react";
import styled from "styled-components";
import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import PageTransition from "./PageTransition";

const socket = io("http://localhost:5000");

const Input = styled.input`
  background-color: #e7e7e760;
  border: none;
  color: #ffffff;
  padding: 8px;
  width: 250px;
  border-radius: 4px;
  &:focus {
    outline: none;
  }
`;

function Perfil() {
  const [user, setUser] = useState(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [genero, setGenero] = useState("");
  const [data_nascimento, setDataNascimento] = useState("");

  const fetchUser = () => {
    axios
      .get("http://localhost:5000/userList")
      .then((response) => {
        const userData = response.data;
        setUser(userData);
        setNome(userData.nome);
        setEmail(userData.email);
        setGenero(userData.genero);
        setDataNascimento(userData.data_nascimento);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchUser();

    socket.on("updateUser", fetchUser);

    return () => {
      socket.off("updateUser", fetchUser);
    };
  }, []);

  const handleUpdateUser = () => {
    const updatedUser = { nome, email, genero, data_nascimento };

    axios
      .patch("http://localhost:5000/user", updatedUser)
      .then(() => {
        socket.emit("updateUser");
        alert("Perfil atualizado com sucesso!");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (!user) return <p>Carregando...</p>;

  return (
    <PageTransition>
      <div className="w-full flex flex-col gap-6 justify-center items-center">
        <div className="p-10 rounded-md flex flex-col gap-6 justify-center items-center mt-[50px] bg-[#222222]">
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2 items-start w-[250px]">
              <User size={28} />
              <p className="text-[20px]">Nome</p>
            </div>
            <Input
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2 items-start w-[250px]">
              <MailCheck size={28} />
              <p className="text-[20px]">Email</p>
            </div>
            <Input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2 items-start w-[250px]">
              <Dna size={28} />
              <p className="text-[20px]">Gênero</p>
            </div>
            <Input
              value={genero}
              onChange={(event) => setGenero(event.target.value)}
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2 items-start w-[250px]">
              <Cake size={28} />
              <p className="text-[20px]">Nascimento</p>
            </div>
            <Input
              value={data_nascimento}
              onChange={(event) => setDataNascimento(event.target.value)}
            />
          </div>

          <button
            onClick={handleUpdateUser}
            className="bg-red-600 mt-3 py-2 px-5 rounded-md text-[#ffffff] hover:bg-[#e73333b8] active:bg-[#e73333]"
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </PageTransition>
  );
}

export default Perfil;
