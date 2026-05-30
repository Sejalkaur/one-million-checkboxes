import { useEffect } from "react";
import { io } from "socket.io-client";

function App() {
  useEffect(() => {
    const socket = io("http://localhost:3000");

    socket.on("connect", () => {
      console.log("Socket connected");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <h1>One Million Checkboxes</h1>
    </div>
  );
}

export default App;