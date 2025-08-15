import express from "express";
import cors from "cors";
import fs from "fs";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const PORT = 5000;
const filePath = "series.json";
const filePathUser = "user.json";

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

app.use(cors());
app.use(express.json());

const readData = (path) => {
  return JSON.parse(fs.readFileSync(path, "utf-8"));
};

const writeData = (path, data) => {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
};

app.get("/data", (req, res) => {
  res.json(readData(filePath));
});

app.patch("/series/:id/favorite", (req, res) => {
  const series = readData(filePath);
  const { id } = req.params;
  const index = series.findIndex((s) => s.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "Série não encontrada" });
  }

  series[index].favorite = series[index].favorite === "n" ? "s" : "n";
  writeData(filePath, series);

  io.emit("updateSeries");

  res.json(series[index]);
});

app.get("/userList", (req, res) => {
  res.json(readData(filePathUser));
});

app.patch("/user", (req, res) => {
  const { nome, email, genero, data_nascimento } = req.body;

  if (!nome || !email || !genero || !data_nascimento) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios" });
  }

  const userData = {
    nome,
    email,
    genero,
    data_nascimento,
  };

  try {
    writeData(filePathUser, userData);

    io.emit("updateUser", userData);
    res.json(userData);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar os dados do usuário" });
  }
});

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
