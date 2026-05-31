import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:3000");

function App() {
  const [checkboxes, setCheckboxes] = useState({});

  useEffect(() => {
    socket.on("initial_state", (data) => {
      setCheckboxes(data);
    });

    socket.on("checkbox_updated", ({ id, checked }) => {
      setCheckboxes((prev) => ({
        ...prev,
        [id]: checked,
      }));
    });

    return () => {
      socket.off("initial_state");
      socket.off("checkbox_updated");
    };
  }, []);

  const handleChange = (id, checked) => {
    socket.emit("toggle_checkbox", {
      id,
      checked,
    });
  };

  return (
    <div className="container">
      <h1>Realtime Checkbox Grid</h1>

      <div className="grid">
        {Array.from({ length: 100 }).map((_, index) => {
          const id = index + 1;

          return (
            <label className="checkbox-container" key={id}>
              <input
                type="checkbox"
                className="checkbox"
                checked={checkboxes[id] || false}
                onChange={(e) => handleChange(id, e.target.checked)}
              />
              <span className="checkmark"></span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default App;