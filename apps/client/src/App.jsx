import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

function App() {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    socket.on("checkbox_updated", (value) => {
      setChecked(value);
    });

    return () => {
      socket.off("checkbox_updated");
    };
  }, []);

  const handleChange = () => {
    socket.emit("toggle_checkbox", !checked);
  };

  return (
    <div>
      <h1>Realtime Checkbox Test</h1>

      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
      />
    </div>
  );
}

export default App;