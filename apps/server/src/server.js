const redisClient = require("./core/redis/redis.client");
const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", async (socket) => {
  const currentState =
    await redisClient.get("checkbox:1");

  socket.emit(
    "checkbox_updated",
    JSON.parse(currentState || "false")
  );
  console.log("Client connected:", socket.id);

   socket.on("toggle_checkbox", async (value) => {

  await redisClient.set(
    "checkbox:1",
    JSON.stringify(value)
  );

  io.emit("checkbox_updated", value);
});

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

async function startServer() {
  await redisClient.connect();

  console.log("Redis Connected");

  server.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

startServer();