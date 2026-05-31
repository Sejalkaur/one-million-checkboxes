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
  const allCheckboxes = {};

  for (let i = 1; i <= 100; i++) {
    const value = await redisClient.getBit(
      "checkboxes",
      i
    );

    allCheckboxes[i] = Boolean(value);
  }

  socket.emit("initial_state", allCheckboxes);

  console.log("Client connected:", socket.id);

  socket.on("toggle_checkbox", async ({ id, checked }) => {

    await redisClient.setBit(
      "checkboxes",
      id,
      checked ? 1 : 0
    );

    io.emit("checkbox_updated", {
      id,
      checked,
    });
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